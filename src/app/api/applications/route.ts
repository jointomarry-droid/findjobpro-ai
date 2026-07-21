import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth'

// GET /api/applications - Get user's applications
export async function GET(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  const searchParams = request.nextUrl.searchParams
  const status = searchParams.get('status') || 'all'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')
  const skip = (page - 1) * limit

  try {
    const where: any = {
      userId: user.id,
    }

    if (status !== 'all') {
      where.status = status.toUpperCase()
    }

    const [applications, total] = await Promise.all([
      prisma.application.findMany({
        where,
        include: {
          job: {
            select: {
              id: true,
              title: true,
              slug: true,
              company: {
                select: {
                  id: true,
                  name: true,
                  logoUrl: true,
                  slug: true,
                },
              },
            },
          },
        },
        skip,
        take: limit,
        orderBy: { appliedAt: 'desc' },
      }),
      prisma.application.count({ where }),
    ])

    return NextResponse.json({
      applications,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get applications error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch applications' },
      { status: 500 }
    )
  }
}

// POST /api/applications - Apply to a job
export async function POST(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const body = await request.json()
    const { jobId, resumeId, coverLetter } = body

    if (!jobId) {
      return NextResponse.json(
        { error: 'Job ID is required' },
        { status: 400 }
      )
    }

    // Check if already applied
    const existingApplication = await prisma.application.findFirst({
      where: {
        jobId,
        userId: user.id,
      },
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: 'You have already applied to this job' },
        { status: 400 }
      )
    }

    const newApplication = await prisma.application.create({
      data: {
        jobId,
        userId: user.id,
        resumeId,
        coverLetter,
        status: 'SUBMITTED',
      },
      include: {
        job: {
          select: {
            id: true,
            title: true,
            company: {
              select: {
                name: true,
                logoUrl: true,
              },
            },
          },
        },
      },
    })

    // Increment applications count on the job
    await prisma.job.update({
      where: { id: jobId },
      data: {
        applicationsCount: {
          increment: 1,
        },
      },
    })

    return NextResponse.json(newApplication, { status: 201 })
  } catch (error) {
    console.error('Application error:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}

// PUT /api/applications - Update application status
export async function PUT(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const body = await request.json()
    const { id, status } = body

    if (!id || !status) {
      return NextResponse.json(
        { error: 'Application ID and status are required' },
        { status: 400 }
      )
    }

    // Check if the application belongs to the user or if user is employer/admin
    const application = await prisma.application.findUnique({
      where: { id },
      include: {
        job: {
          include: {
            company: {
              include: { teamMembers: true },
            },
          },
        },
      },
    })

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      )
    }

    const isOwner = application.userId === user.id
    const isEmployer = application.job.company.teamMembers.some(
      (member) => member.userId === user.id
    )
    const isAdmin = user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'

    if (!isOwner && !isEmployer && !isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized to update this application' },
        { status: 403 }
      )
    }

    const updatedApplication = await prisma.application.update({
      where: { id },
      data: { status: status.toUpperCase() },
    })

    return NextResponse.json(updatedApplication)
  } catch (error) {
    console.error('Update application error:', error)
    return NextResponse.json(
      { error: 'Failed to update application' },
      { status: 500 }
    )
  }
}
