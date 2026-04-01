import { NextRequest, NextResponse } from 'next/server'
import { addEnquiry } from '@/lib/enquiries'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, service, budget, amount, message } = body

    if (!name || !email || !service || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const enquiry = addEnquiry({ name, email, company, service, budget, amount, message })
    return NextResponse.json({ success: true, id: enquiry.id })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
