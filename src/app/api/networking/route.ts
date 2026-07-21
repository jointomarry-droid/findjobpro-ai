import { NextResponse, type NextRequest } from 'next/server'

// GET /api/networking - Get connections and suggestions
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const type = searchParams.get('type')

  if (type === 'connections') {
    const connections = [
      {
        id: 1,
        name: 'Alice Johnson',
        role: 'Senior Software Engineer',
        company: 'Google',
        mutualConnections: 12,
        status: 'connected',
        skills: ['React', 'TypeScript', 'System Design'],
      },
      {
        id: 2,
        name: 'Bob Smith',
        role: 'Tech Lead',
        company: 'Meta',
        mutualConnections: 8,
        status: 'connected',
        skills: ['Node.js', 'AWS', 'Architecture'],
      },
    ]
    return NextResponse.json({ connections })
  }

  if (type === 'suggestions') {
    const suggestions = [
      {
        id: 4,
        name: 'David Brown',
        role: 'Staff Engineer',
        company: 'Netflix',
        mutualConnections: 15,
        skills: ['React', 'Performance', 'Web Vitals'],
        reason: 'Shares your React expertise',
      },
      {
        id: 5,
        name: 'Emma Davis',
        role: 'Engineering Manager',
        company: 'Stripe',
        mutualConnections: 10,
        skills: ['Leadership', 'Team Building', 'FinTech'],
        reason: 'Career path alignment',
      },
    ]
    return NextResponse.json({ suggestions })
  }

  return NextResponse.json({
    stats: {
      connections: 247,
      pending: 5,
      profileViews: 892,
      searchAppearances: 2300,
    },
  })
}

// POST /api/networking - Send connection request
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, message } = body

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const connectionRequest = {
      id: Date.now(),
      userId,
      message,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(connectionRequest, { status: 201 })
  } catch (error) {
    console.error('Connection request error:', error)
    return NextResponse.json(
      { error: 'Failed to send connection request' },
      { status: 500 }
    )
  }
}

// PUT /api/networking - Accept/Decline connection
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { connectionId, action } = body

    if (!connectionId || !action) {
      return NextResponse.json(
        { error: 'Connection ID and action are required' },
        { status: 400 }
      )
    }

    if (!['accept', 'decline', 'remove'].includes(action)) {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Connection ${action}ed successfully`,
      connectionId,
      action,
    })
  } catch (error) {
    console.error('Connection action error:', error)
    return NextResponse.json(
      { error: 'Failed to perform action' },
      { status: 500 }
    )
  }
}
