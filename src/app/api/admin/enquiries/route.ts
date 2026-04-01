import { NextRequest, NextResponse } from 'next/server'
import { getEnquiries, markRead, deleteEnquiry } from '@/lib/enquiries'

export async function GET() {
  const enquiries = getEnquiries()
  return NextResponse.json(enquiries)
}

export async function PATCH(req: NextRequest) {
  const { id } = await req.json()
  markRead(id)
  return NextResponse.json({ success: true })
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  deleteEnquiry(id)
  return NextResponse.json({ success: true })
}
