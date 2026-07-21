import { NextResponse, type NextRequest } from 'next/server'
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limit'
import { requireAuth, requireEmployer } from '@/lib/auth'
import { prisma } from '@/lib/db'

// GET /api/jobs - Get all jobs with filtering
export async function GET(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-request-id') || 'anonymous'
  const rateLimit = checkRateLimit(`jobs:GET:${ip}`, { windowMs: 60000, maxRequests: 100 })
  
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: getRateLimitHeaders(`jobs:GET:${ip}`) }
    )
  }

  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('search') || searchParams.get('q') || ''
  const location = searchParams.get('location') || ''
  const type = searchParams.get('type') || 'all'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')
  const skip = (page - 1) * limit

  try {
    const where: any = {
      status: 'ACTIVE',
    }

    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { company: { name: { contains: query, mode: 'insensitive' } } },
        { skillsRequired: { hasSome: [query] } },
      ]
    }

    if (location) {
      where.OR = [
        ...(where.OR || []),
        { city: { contains: location, mode: 'insensitive' } },
        { country: { contains: location, mode: 'insensitive' } },
      ]
    }

    if (type !== 'all') {
      where.jobType = type.toUpperCase()
    }

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where,
        include: {
          company: {
            select: {
              id: true,
              name: true,
              logoUrl: true,
              slug: true,
            },
          },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.job.count({ where }),
    ])

    return NextResponse.json({
      jobs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    }, {
      headers: getRateLimitHeaders(`jobs:GET:${ip}`),
    })
  } catch (error) {
    console.error('Get jobs error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}

// POST /api/jobs - Create a new job (requires employer auth)
export async function POST(request: NextRequest) {
  const user = await requireEmployer(request)
  if (user instanceof NextResponse) return user

  const ip = request.headers.get('x-forwarded-for') || 'anonymous'
  const rateLimit = checkRateLimit(`jobs:POST:${ip}`, { windowMs: 60000, maxRequests: 10 })
  
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: getRateLimitHeaders(`jobs:POST:${ip}`) }
    )
  }

  try {
    const body = await request.json()
    const {
      title,
      description,
      requirements,
      responsibilities,
      benefits,
      jobType,
      experienceLevel,
      remoteType,
      salaryMin,
      salaryMax,
      salaryCurrency,
      salaryPeriod,
      country,
      city,
      skillsRequired,
      visaSponsorship,
      relocationSupport,
      companyId,
    } = body
    
    if (!title || !description || !jobType || !companyId) {
      return NextResponse.json(
        { error: 'Title, description, jobType, and companyId are required' },
        { status: 400 }
      )
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const newJob = await prisma.job.create({
      data: {
        title,
        slug: `${slug}-${Date.now()}`,
        description,
        requirements,
        responsibilities,
        benefits,
        jobType: jobType.toUpperCase(),
        experienceLevel: experienceLevel?.toUpperCase() || 'MID',
        remoteType: remoteType?.toUpperCase() || 'ONSITE',
        salaryMin: salaryMin ? parseFloat(salaryMin) : null,
        salaryMax: salaryMax ? parseFloat(salaryMax) : null,
        salaryCurrency: salaryCurrency || 'USD',
        salaryPeriod: salaryPeriod || 'yearly',
        country,
        city,
        skillsRequired: skillsRequired || [],
        visaSponsorship: visaSponsorship || false,
        relocationSupport: relocationSupport || false,
        companyId,
        status: 'ACTIVE',
      },
      include: {
        company: {
          select: {
            id: true,
            name: true,
            logoUrl: true,
            slug: true,
          },
        },
      },
    })

    return NextResponse.json(newJob, { 
      status: 201,
      headers: getRateLimitHeaders(`jobs:POST:${ip}`),
    })
  } catch (error) {
    console.error('Create job error:', error)
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    )
  }
}

// DELETE /api/jobs - Delete a job
export async function DELETE(request: NextRequest) {
  const user = await requireEmployer(request)
  if (user instanceof NextResponse) return user

  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get('id')
  
  if (!id) {
    return NextResponse.json(
      { error: 'Job ID is required' },
      { status: 400 }
    )
  }

  try {
    // Check if the job belongs to the user's company
    const job = await prisma.job.findUnique({
      where: { id },
      include: { company: { include: { teamMembers: true } } },
    })

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    const isMember = job.company.teamMembers.some(
      (member) => member.userId === user.id
    )

    if (!isMember && user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized to delete this job' },
        { status: 403 }
      )
    }

    await prisma.job.delete({ where: { id } })

    return NextResponse.json({ 
      success: true, 
      message: 'Job deleted successfully',
    })
  } catch (error) {
    console.error('Delete job error:', error)
    return NextResponse.json(
      { error: 'Failed to delete job' },
      { status: 500 }
    )
  }
}
