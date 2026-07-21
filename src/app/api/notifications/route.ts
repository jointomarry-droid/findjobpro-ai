import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import { getAuthUser } from '@/lib/auth'
import { z } from 'zod'

const markReadSchema = z.object({
  id: z.string().uuid('Invalid notification ID').optional(),
  markAll: z.boolean().optional(),
})

const deleteNotificationsSchema = z.object({
  ids: z.array(z.string().uuid('Invalid notification ID')).min(1, 'At least one notification ID is required'),
})

// GET /api/notifications - Get user's notifications
export async function GET(request: NextRequest) {
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  try {
    const [notifications, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
      prisma.notification.count({
        where: {
          userId: user.id,
          read: false,
        },
      }),
    ])

    return NextResponse.json({
      notifications,
      unreadCount,
    })
  } catch (error) {
    console.error('Get notifications error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}

// PUT /api/notifications - Mark notifications as read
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
    const validationResult = markReadSchema.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      )
    }

    const { id, markAll } = validationResult.data

    if (!id && !markAll) {
      return NextResponse.json(
        { error: 'Either notification ID or markAll flag is required' },
        { status: 400 }
      )
    }

    if (markAll) {
      await prisma.notification.updateMany({
        where: {
          userId: user.id,
          read: false,
        },
        data: {
          read: true,
        },
      })

      return NextResponse.json({
        success: true,
        message: 'All notifications marked as read',
      })
    }

    if (id) {
      const notification = await prisma.notification.findUnique({
        where: { id },
      })

      if (!notification) {
        return NextResponse.json(
          { error: 'Notification not found' },
          { status: 404 }
        )
      }

      if (notification.userId !== user.id) {
        return NextResponse.json(
          { error: 'Access denied' },
          { status: 403 }
        )
      }

      await prisma.notification.update({
        where: { id },
        data: { read: true },
      })

      return NextResponse.json({
        success: true,
        message: 'Notification marked as read',
      })
    }
  } catch (error) {
    console.error('Mark notification read error:', error)
    return NextResponse.json(
      { error: 'Failed to mark notification as read' },
      { status: 500 }
    )
  }
}

// DELETE /api/notifications - Delete notifications
export async function DELETE(request: NextRequest) {
  const user = await getAuthUser(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    const validationResult = deleteNotificationsSchema.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      )
    }

    const { ids } = validationResult.data

    // Verify ownership of all notifications before deletion
    const notifications = await prisma.notification.findMany({
      where: {
        id: { in: ids },
      },
    })

    const nonOwnedNotifications = notifications.filter(
      (n) => n.userId !== user.id
    )

    if (nonOwnedNotifications.length > 0) {
      return NextResponse.json(
        { error: 'Access denied to one or more notifications' },
        { status: 403 }
      )
    }

    await prisma.notification.deleteMany({
      where: {
        id: { in: ids },
        userId: user.id,
      },
    })

    return NextResponse.json({
      success: true,
      message: `${ids.length} notification(s) deleted`,
    })
  } catch (error) {
    console.error('Delete notifications error:', error)
    return NextResponse.json(
      { error: 'Failed to delete notifications' },
      { status: 500 }
    )
  }
}
