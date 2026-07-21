import { NextResponse, type NextRequest } from 'next/server'
import { requireAdmin } from '@/lib/auth'

// GET /api/admin - Get admin data
export async function GET(request: NextRequest) {
  const user = await requireAdmin(request)
  
  if (user instanceof NextResponse) {
    return user
  }

  const searchParams = request.nextUrl.searchParams
  const type = searchParams.get('type')

  if (type === 'stats') {
    const stats = {
      totalUsers: 125847,
      totalJobs: 34291,
      totalCompanies: 8432,
      totalApplications: 892341,
      monthlyRevenue: 284750,
      activeSubscriptions: 12847,
    }
    return NextResponse.json({ stats })
  }

  if (type === 'recentActivity') {
    const activities = [
      { id: 1, action: 'New company registered', target: 'TechCorp Inc.', time: '2 min ago', type: 'company' },
      { id: 2, action: 'Job flagged for review', target: 'Suspicious posting', time: '15 min ago', type: 'flag' },
      { id: 3, action: 'New premium subscription', target: 'StartupXYZ', time: '1 hour ago', type: 'subscription' },
    ]
    return NextResponse.json({ activities })
  }

  return NextResponse.json({ message: 'Admin API' })
}

// POST /api/admin - Admin actions
export async function POST(request: NextRequest) {
  const user = await requireAdmin(request)
  
  if (user instanceof NextResponse) {
    return user
  }

  try {
    const body = await request.json()
    const { action, targetId, reason } = body

    switch (action) {
      case 'verify-company':
        return NextResponse.json({ 
          success: true, 
          message: `Company ${targetId} verified`,
          performedBy: user.id,
        })
      
      case 'reject-company':
        return NextResponse.json({ 
          success: true, 
          message: `Company ${targetId} rejected`,
          reason,
          performedBy: user.id,
        })
      
      case 'suspend-user':
        return NextResponse.json({ 
          success: true, 
          message: `User ${targetId} suspended`,
          reason,
          performedBy: user.id,
        })
      
      case 'remove-job':
        return NextResponse.json({ 
          success: true, 
          message: `Job ${targetId} removed`,
          reason,
          performedBy: user.id,
        })
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('Admin action error:', error)
    return NextResponse.json(
      { error: 'Failed to perform action' },
      { status: 500 }
    )
  }
}

// PUT /api/admin - Update settings
export async function PUT(request: NextRequest) {
  const user = await requireAdmin(request)
  
  if (user instanceof NextResponse) {
    return user
  }

  try {
    const body = await request.json()
    const { settings } = body

    return NextResponse.json({ 
      success: true, 
      message: 'Settings updated',
      settings,
      performedBy: user.id,
    })
  } catch (error) {
    console.error('Admin update error:', error)
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}
