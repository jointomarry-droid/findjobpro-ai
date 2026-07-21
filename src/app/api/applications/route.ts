import { NextResponse, type NextRequest } from 'next/server'
import { Prisma, ApplicationStatus } from '@prisma/client'
import { prisma } from '@/lib/db'
import { getAuthUser } from '@/lib/auth'
import { z } from 'zod'

const createApplicationSchema = z.object({
  jobId: z.string().uuid('Invalid job ID'),
  resumeId: z.string().uuid('Invalid resume ID').optional(),
  coverLetter: z.string().max(5000).optional(),
})

const updateApplicationSchema = z.object({
  id: z.string().uuid('Invalid application ID'),
  status: z.enum([
    'SUBMITTED',
    'REVIEWED',
    'SHORTLISTED',
    'INTERVIEW_SCHEDULED',
    'INTERVIEWED',
    'OFFERED',
    'ACCEPTED',
    'REJECTED',
    'WITHDRAWN',
  ]),
  notes: z.string().max(2000).optional(),
})

// GET /api/applications - Get user's applications
export async function GET(request: NextRequest) {
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  const searchParams = request.nextUrl.searchParams
  const status = searchParams.get('status') || 'all'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')
  const skip = (page - 1) * limit

  try {
    const where: Prisma.ApplicationWhereInput = {
      userId: user.id,
    }

    if (status !== 'all') {
      where.status = status.toUpperCase() as ApplicationStatus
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
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    const validationResult = createApplicationSchema.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      )
    }

    const { jobId, resumeId, coverLetter } = validationResult.data

    const job = await prisma.job.findUnique({ where: { id: jobId } })
    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    const existingApplication = await prisma.application.findFirst({
      where: { jobId, userId: user.id },
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: 'You have already applied to this job' },
        { status: 400 }
      )
    }

    const [newApplication] = await prisma.$transaction([
      prisma.application.create({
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
      }),
      prisma.job.update({
        where: { id: jobId },
        data: { applicationsCount: { increment: 1 } },
      }),
    ])

    return NextResponse.json(newApplication, { status: 201 })
  } catch (error) {
    console.error('Application error:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}

// PUT /api/applications - Update application status (employer only)
export async function PUT(request: NextRequest) {
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    const validationResult = updateApplicationSchema.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      )
    }

    const { id, status, notes } = validationResult.data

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

    const isEmployer = application.job.company.teamMembers.some(
      (member) => member.userId === user.id
    )
    const isAdmin = user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'

    if (!isEmployer && !isAdmin) {
      return NextResponse.json(
        { error: 'Only the employer or admin can update application status' },
        { status: 403 }
      )
    }

    const updatedApplication = await prisma.application.update({
      where: { id },
      data: { status: status as ApplicationStatus, notes },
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
