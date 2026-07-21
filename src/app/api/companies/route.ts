import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get('slug')
    const search = searchParams.get('search')
    const industry = searchParams.get('industry')

    if (slug) {
      const company = await prisma.company.findUnique({
        where: { slug },
        include: {
          jobs: {
            where: { status: 'ACTIVE' },
            select: { id: true, title: true, slug: true, jobType: true, city: true, country: true },
            orderBy: { createdAt: 'desc' },
          },
          _count: { select: { jobs: true } },
        },
      })
      if (!company) {
        return NextResponse.json({ error: 'Company not found' }, { status: 404 })
      }
      return NextResponse.json({ company })
    }

    const where: Record<string, unknown> = {}
    if (search) {
      where.name = { contains: search, mode: 'insensitive' }
    }
    if (industry && industry !== 'all') {
      where.industry = { contains: industry, mode: 'insensitive' }
    }

    const companies = await prisma.company.findMany({
      where,
      include: {
        _count: { select: { jobs: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ companies })
  } catch (error) {
    console.error('Companies API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const authResult = await requireAuth(request)
  if (authResult instanceof NextResponse) return authResult
  const user = authResult

  try {
    const body = await request.json()
    const { name, description, website, industry, companySize, foundedYear, headquartersCountry, headquartersCity, logoUrl, coverUrl } = body

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const existing = await prisma.company.findUnique({ where: { slug } })
    if (existing) {
      return NextResponse.json({ error: 'Company with this name already exists' }, { status: 409 })
    }

    const company = await prisma.company.create({
      data: {
        name,
        slug,
        description,
        website,
        industry,
        companySize,
        foundedYear: foundedYear ? parseInt(foundedYear) : null,
        headquartersCountry,
        headquartersCity,
        logoUrl,
        coverUrl,
      },
    })

    return NextResponse.json(company, { status: 201 })
  } catch (error) {
    console.error('Company create error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
