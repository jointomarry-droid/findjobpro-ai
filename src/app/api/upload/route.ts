import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

const ALLOWED_TYPES = {
  resume: ['application/pdf'],
  avatar: ['image/jpeg', 'image/png', 'image/webp'],
  'company-logo': ['image/jpeg', 'image/png', 'image/webp'],
} as const

type UploadType = keyof typeof ALLOWED_TYPES

export async function POST(request: NextRequest) {
  const user = await requireAuth(request)
  if (user instanceof NextResponse) return user

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const uploadType = formData.get('type') as string | null

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    if (!uploadType || !(uploadType in ALLOWED_TYPES)) {
      return NextResponse.json(
        { error: 'Invalid upload type. Must be: resume, avatar, or company-logo' },
        { status: 400 }
      )
    }

    const type = uploadType as UploadType
    const allowedMimeTypes = ALLOWED_TYPES[type]

    if (!allowedMimeTypes.includes(file.type as typeof allowedMimeTypes[number])) {
      return NextResponse.json(
        { error: `Invalid file type. Allowed: ${allowedMimeTypes.join(', ')}` },
        { status: 400 }
      )
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File size exceeds 10MB limit' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const bucket = type === 'resume' ? 'resumes' : 'avatars'
    const timestamp = Date.now()
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const fileName = `${user.id}/${timestamp}-${sanitizedName}`

    const arrayBuffer = await file.arrayBuffer()
    const fileBuffer = new Uint8Array(arrayBuffer)

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, fileBuffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      console.error('Upload error:', error)
      return NextResponse.json(
        { error: 'Failed to upload file' },
        { status: 500 }
      )
    }

    if (type === 'resume') {
      return NextResponse.json({
        path: data.path,
        bucket,
        type,
      })
    }

    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path)

    return NextResponse.json({
      url: urlData.publicUrl,
      path: data.path,
      bucket,
      type,
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to process upload' },
      { status: 500 }
    )
  }
}
