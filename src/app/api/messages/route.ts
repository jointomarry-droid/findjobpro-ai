import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth'

// GET /api/messages - Get user's conversations
export async function GET(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  const searchParams = request.nextUrl.searchParams
  const conversationId = searchParams.get('conversationId')

  try {
    if (conversationId) {
      // Get specific conversation messages
      const messages = await prisma.message.findMany({
        where: {
          OR: [
            { senderId: user.id, receiverId: conversationId },
            { senderId: conversationId, receiverId: user.id },
          ],
        },
        include: {
          sender: {
            select: {
              id: true,
              name: true,
              avatarUrl: true,
            },
          },
        },
        orderBy: { createdAt: 'asc' },
      })

      return NextResponse.json({ messages })
    }

    // Get all conversations
    const conversations = await prisma.message.groupBy({
      by: ['senderId', 'receiverId'],
      where: {
        OR: [
          { senderId: user.id },
          { receiverId: user.id },
        ],
      },
      _max: {
        createdAt: true,
      },
      _count: {
        id: true,
      },
    })

    // Get unique conversation partners
    const conversationPartnerIds = new Set<string>()
    conversations.forEach((conv) => {
      if (conv.senderId !== user.id) conversationPartnerIds.add(conv.senderId)
      if (conv.receiverId !== user.id) conversationPartnerIds.add(conv.receiverId)
    })

    const partners = await prisma.user.findMany({
      where: {
        id: { in: Array.from(conversationPartnerIds) },
      },
      select: {
        id: true,
        name: true,
        avatarUrl: true,
      },
    })

    // Get last message for each conversation
    const conversationsWithLastMessage = await Promise.all(
      partners.map(async (partner) => {
        const lastMessage = await prisma.message.findFirst({
          where: {
            OR: [
              { senderId: user.id, receiverId: partner.id },
              { senderId: partner.id, receiverId: user.id },
            ],
          },
          orderBy: { createdAt: 'desc' },
          select: {
            content: true,
            createdAt: true,
            read: true,
          },
        })

        const unreadCount = await prisma.message.count({
          where: {
            senderId: partner.id,
            receiverId: user.id,
            read: false,
          },
        })

        return {
          id: partner.id,
          name: partner.name,
          avatarUrl: partner.avatarUrl,
          lastMessage: lastMessage?.content || '',
          timestamp: lastMessage?.createdAt || new Date(),
          unread: unreadCount,
        }
      })
    )

    // Sort by last message timestamp
    conversationsWithLastMessage.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )

    return NextResponse.json({ conversations: conversationsWithLastMessage })
  } catch (error) {
    console.error('Get messages error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    )
  }
}

// POST /api/messages - Send a message
export async function POST(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const body = await request.json()
    const { receiverId, content } = body

    if (!receiverId || !content) {
      return NextResponse.json(
        { error: 'Receiver ID and content are required' },
        { status: 400 }
      )
    }

    const newMessage = await prisma.message.create({
      data: {
        senderId: user.id,
        receiverId,
        content,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            avatarUrl: true,
          },
        },
      },
    })

    return NextResponse.json(newMessage, { status: 201 })
  } catch (error) {
    console.error('Send message error:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}

// PUT /api/messages - Mark conversation as read
export async function PUT(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const body = await request.json()
    const { senderId } = body

    if (!senderId) {
      return NextResponse.json(
        { error: 'Sender ID is required' },
        { status: 400 }
      )
    }

    await prisma.message.updateMany({
      where: {
        senderId,
        receiverId: user.id,
        read: false,
      },
      data: {
        read: true,
      },
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Conversation marked as read' 
    })
  } catch (error) {
    console.error('Mark read error:', error)
    return NextResponse.json(
      { error: 'Failed to mark as read' },
      { status: 500 }
    )
  }
}
