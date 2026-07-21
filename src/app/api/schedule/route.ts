import { NextResponse, type NextRequest } from 'next/server'

// GET /api/schedule - Get scheduled interviews
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const date = searchParams.get('date')
  const userId = searchParams.get('userId')

  const interviews = [
    {
      id: 1,
      candidate: 'Alice Johnson',
      candidateId: 'user_1',
      company: 'TechCorp',
      position: 'Senior React Developer',
      date: '2026-07-22',
      time: '10:00 AM',
      duration: 60,
      type: 'technical',
      status: 'confirmed',
      meetingLink: 'https://meet.example.com/abc123',
      notes: 'Focus on React hooks and system design',
    },
    {
      id: 2,
      candidate: 'Bob Smith',
      candidateId: 'user_2',
      company: 'InnovateLabs',
      position: 'AI Engineer',
      date: '2026-07-23',
      time: '2:00 PM',
      duration: 45,
      type: 'behavioral',
      status: 'pending',
      meetingLink: null,
      notes: 'Prepare STAR questions',
    },
  ]

  const filtered = date 
    ? interviews.filter(i => i.date === date)
    : interviews

  return NextResponse.json({ interviews: filtered })
}

// POST /api/schedule - Create interview
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { candidateId, position, date, time, duration, type, notes } = body

    if (!candidateId || !date || !time) {
      return NextResponse.json(
        { error: 'Candidate, date, and time are required' },
        { status: 400 }
      )
    }

    const newInterview = {
      id: Date.now(),
      candidateId,
      position,
      date,
      time,
      duration: duration || 60,
      type: type || 'technical',
      status: 'pending',
      meetingLink: `https://meet.example.com/${Date.now()}`,
      notes,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(newInterview, { status: 201 })
  } catch (error) {
    console.error('Create interview error:', error)
    return NextResponse.json(
      { error: 'Failed to create interview' },
      { status: 500 }
    )
  }
}

// PUT /api/schedule - Update interview
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, notes } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Interview ID is required' },
        { status: 400 }
      )
    }

    const updatedInterview = {
      id,
      status,
      notes,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(updatedInterview)
  } catch (error) {
    console.error('Update interview error:', error)
    return NextResponse.json(
      { error: 'Failed to update interview' },
      { status: 500 }
    )
  }
}

// DELETE /api/schedule - Cancel interview
export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get('id')

  if (!id) {
    return NextResponse.json(
      { error: 'Interview ID is required' },
      { status: 400 }
    )
  }

  return NextResponse.json({ 
    success: true, 
    message: 'Interview cancelled successfully' 
  })
}
