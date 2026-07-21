import { type NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from '@/lib/jwt'

export async function getAuthUser(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value
  
  if (!token) {
    return null
  }

  try {
    const user = await getUserFromToken(token)
    return user
  } catch {
    return null
  }
}

export async function requireAuth(request: NextRequest) {
  const user = await getAuthUser(request)
  
  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  return user
}

export async function requireAdmin(request: NextRequest) {
  const user = await requireAuth(request)
  
  if (user instanceof NextResponse) {
    return user
  }

  if (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
    return NextResponse.json(
      { error: 'Admin access required' },
      { status: 403 }
    )
  }

  return user
}

export async function requireEmployer(request: NextRequest) {
  const user = await requireAuth(request)
  
  if (user instanceof NextResponse) {
    return user
  }

  if (user.role !== 'EMPLOYER' && user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
    return NextResponse.json(
      { error: 'Employer access required' },
      { status: 403 }
    )
  }

  return user
}
