import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import { hashPassword, comparePassword, signToken, getUserFromToken } from '@/lib/jwt'

// POST /api/auth/login
export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action } = body

  if (action === 'login') {
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    try {
      const user = await prisma.user.findUnique({
        where: { email },
      })

      if (!user || !user.passwordHash) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        )
      }

      const isValid = await comparePassword(password, user.passwordHash)
      if (!isValid) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        )
      }

      const token = signToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      })
      
      const response = NextResponse.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          avatarUrl: user.avatarUrl,
        },
      })

      response.cookies.set('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      })

      return response
    } catch (error) {
      console.error('Login error:', error)
      return NextResponse.json(
        { error: 'Login failed' },
        { status: 500 }
      )
    }
  }

  if (action === 'register') {
    const { email, password, name, role } = body

    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Email, password, and name are required' },
        { status: 400 }
      )
    }

    try {
      const existingUser = await prisma.user.findUnique({
        where: { email },
      })

      if (existingUser) {
        return NextResponse.json(
          { error: 'Email already registered' },
          { status: 400 }
        )
      }

      const passwordHash = await hashPassword(password)

      const newUser = await prisma.user.create({
        data: {
          email,
          passwordHash,
          name,
          role: role?.toUpperCase() || 'JOB_SEEKER',
        },
      })

      await prisma.subscription.create({
        data: {
          userId: newUser.id,
          planName: 'Free',
          planType: 'FREE',
          status: 'ACTIVE',
          aiCreditsRemaining: 50,
          aiCreditsTotal: 50,
          currentPeriodStart: new Date(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      })

      const token = signToken({
        userId: newUser.id,
        email: newUser.email,
        role: newUser.role,
      })

      const response = NextResponse.json({
        success: true,
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
        },
      }, { status: 201 })

      response.cookies.set('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      })

      return response
    } catch (error) {
      console.error('Registration error:', error)
      return NextResponse.json(
        { error: 'Registration failed' },
        { status: 500 }
      )
    }
  }

  if (action === 'logout') {
    const response = NextResponse.json({ success: true })
    response.cookies.delete('auth_token')
    return response
  }

  return NextResponse.json(
    { error: 'Invalid action' },
    { status: 400 }
  )
}

// GET /api/auth/me - Get current user
export async function GET(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value

  if (!token) {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    )
  }

  try {
    const user = await getUserFromToken(token)

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json(
      { error: 'Auth failed' },
      { status: 500 }
    )
  }
}
