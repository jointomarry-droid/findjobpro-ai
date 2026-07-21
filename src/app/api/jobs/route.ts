import { NextResponse, type NextRequest } from 'next/server'
import { Prisma, JobType, RemoteType, ExperienceLevel } from '@prisma/client'
import { prisma } from '@/lib/db'
import { getAuthUser } from '@/lib/auth'
import { z } from 'zod'

const createJobSchema = z.object({
  title: z.string().min(1, 'Job title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  requirements: z.string().optional(),
  responsibilities: z.string().optional(),
  benefits: z.string().optional(),
  jobType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP', 'FREELANCE']),
  experienceLevel: z.enum(['ENTRY', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE']).default('MID'),
  remoteType: z.enum(['REMOTE', 'HYBRID', 'ONSITE']).default('ONSITE'),
  salaryMin: z.number().positive().optional(),
  salaryMax: z.number().positive().optional(),
  salaryCurrency: z.string().default('USD'),
  salaryPeriod: z.string().default('yearly'),
  country: z.string().optional(),
  city: z.string().optional(),
  skillsRequired: z.array(z.string()).default([]),
  visaSponsorship: z.boolean().default(false),
  relocationSupport: z.boolean().default(false),
  companyId: z.string().uuid('Invalid company ID'),
})

// GET /api/jobs - List jobs with filters and pagination
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const search = searchParams.get('search') || searchParams.get('q') || ''
  const type = searchParams.get('type') || 'all'
  const remote = searchParams.get('remote') || 'all'
  const experience = searchParams.get('experience') || 'all'
  const minSalary = searchParams.get('minSalary')
  const maxSalary = searchParams.get('maxSalary')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')
  const skip = (page - 1) * limit

  try {
    const where: Prisma.JobWhereInput = {
      status: 'ACTIVE',
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (type !== 'all') {
      where.jobType = type.toUpperCase() as JobType
    }

    if (remote !== 'all') {
      where.remoteType = remote.toUpperCase() as RemoteType
    }

    if (experience !== 'all') {
      where.experienceLevel = experience.toUpperCase() as ExperienceLevel
    }

    if (minSalary) {
      where.salaryMax = { gte: parseFloat(minSalary) }
    }

    if (maxSalary) {
      where.salaryMin = { lte: parseFloat(maxSalary) }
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
    })
  } catch (error) {
    console.error('Get jobs error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}

// POST /api/jobs - Create a new job (employer only)
export async function POST(request: NextRequest) {
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  if (user.role !== 'EMPLOYER' && user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
    return NextResponse.json(
      { error: 'Employer access required' },
      { status: 403 }
    )
  }

  try {
    const body = await request.json()
    const validationResult = createJobSchema.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      )
    }

    const data = validationResult.data

    const company = await prisma.company.findUnique({
      where: { id: data.companyId },
      include: { teamMembers: true },
    })

    if (!company) {
      return NextResponse.json(
        { error: 'Company not found' },
        { status: 400 }
      )
    }

    const isOwner = company.teamMembers.some(
      (member) => member.userId === user.id && (member.role === 'owner' || member.role === 'admin')
    )

    if (!isOwner && user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'You are not authorized to create jobs for this company' },
        { status: 403 }
      )
    }

    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const newJob = await prisma.job.create({
      data: {
        title: data.title,
        slug: `${slug}-${Date.now()}`,
        description: data.description,
        requirements: data.requirements,
        responsibilities: data.responsibilities,
        benefits: data.benefits,
        jobType: data.jobType,
        experienceLevel: data.experienceLevel,
        remoteType: data.remoteType,
        salaryMin: data.salaryMin,
        salaryMax: data.salaryMax,
        salaryCurrency: data.salaryCurrency,
        salaryPeriod: data.salaryPeriod,
        country: data.country,
        city: data.city,
        skillsRequired: data.skillsRequired,
        visaSponsorship: data.visaSponsorship,
        relocationSupport: data.relocationSupport,
        companyId: data.companyId,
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

    return NextResponse.json(newJob, { status: 201 })
  } catch (error) {
    console.error('Create job error:', error)
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    )
  }
}
