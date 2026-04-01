import fs from 'fs'
import path from 'path'

export interface Enquiry {
  id: string
  name: string
  email: string
  company?: string
  service: string
  budget: string
  amount?: string
  message: string
  createdAt: string
  read: boolean
}

const filePath = path.join(process.cwd(), 'src/data/enquiries.json')

function ensureFile() {
  const dir = path.dirname(filePath)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, JSON.stringify([]))
}

export function getEnquiries(): Enquiry[] {
  ensureFile()
  try {
    const data = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function addEnquiry(data: Omit<Enquiry, 'id' | 'createdAt' | 'read'>): Enquiry {
  ensureFile()
  const enquiries = getEnquiries()
  const newEnquiry: Enquiry = {
    ...data,
    id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    read: false,
  }
  enquiries.unshift(newEnquiry)
  fs.writeFileSync(filePath, JSON.stringify(enquiries, null, 2))
  return newEnquiry
}

export function markRead(id: string): void {
  ensureFile()
  const enquiries = getEnquiries()
  const idx = enquiries.findIndex((e) => e.id === id)
  if (idx !== -1) {
    enquiries[idx].read = true
    fs.writeFileSync(filePath, JSON.stringify(enquiries, null, 2))
  }
}

export function deleteEnquiry(id: string): void {
  ensureFile()
  const enquiries = getEnquiries().filter((e) => e.id !== id)
  fs.writeFileSync(filePath, JSON.stringify(enquiries, null, 2))
}
