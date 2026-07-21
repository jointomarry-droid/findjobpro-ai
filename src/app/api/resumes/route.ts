import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth'

// GET /api/resumes - Get user's resumes
export async function GET(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get('id')

  try {
    if (id) {
      const resume = await prisma.resume.findUnique({
        where: { id, userId: user.id },
      })

      if (!resume) {
        return NextResponse.json(
          { error: 'Resume not found' },
          { status: 404 }
        )
      }

      return NextResponse.json({ resume })
    }

    const resumes = await prisma.resume.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: 'desc' },
    })

    return NextResponse.json({ resumes })
  } catch (error) {
    console.error('Get resumes error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch resumes' },
      { status: 500 }
    )
  }
}

// POST /api/resumes - Create a new resume
export async function POST(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const body = await request.json()
    const { title, content, templateId } = body

    const resume = await prisma.resume.create({
      data: {
        userId: user.id,
        title: title || 'Untitled Resume',
        content: content || {},
        templateId,
        version: 1,
      },
    })

    return NextResponse.json(resume, { status: 201 })
  } catch (error) {
    console.error('Create resume error:', error)
    return NextResponse.json(
      { error: 'Failed to create resume' },
      { status: 500 }
    )
  }
}

// PUT /api/resumes - Update a resume
export async function PUT(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const body = await request.json()
    const { id, title, content, templateId, atsScore } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Resume ID is required' },
        { status: 400 }
      )
    }

    // Check ownership
    const existing = await prisma.resume.findUnique({
      where: { id },
    })

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json(
        { error: 'Resume not found or unauthorized' },
        { status: 404 }
      )
    }

    const resume = await prisma.resume.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(content && { content }),
        ...(templateId && { templateId }),
        ...(atsScore !== undefined && { atsScore }),
        version: existing.version + 1,
      },
    })

    return NextResponse.json(resume)
  } catch (error) {
    console.error('Update resume error:', error)
    return NextResponse.json(
      { error: 'Failed to update resume' },
      { status: 500 }
    )
  }
}

// DELETE /api/resumes - Delete a resume
export async function DELETE(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get('id')

  if (!id) {
    return NextResponse.json(
      { error: 'Resume ID is required' },
      { status: 400 }
    )
  }

  try {
    const existing = await prisma.resume.findUnique({
      where: { id },
    })

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json(
        { error: 'Resume not found or unauthorized' },
        { status: 404 }
      )
    }

    await prisma.resume.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete resume error:', error)
    return NextResponse.json(
      { error: 'Failed to delete resume' },
      { status: 500 }
    )
  }
}
