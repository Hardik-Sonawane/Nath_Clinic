import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

// content.json lives in frontend/public so it can also be statically served
const CONTENT_FILE = path.join(process.cwd(), 'public', 'content.json')

async function readContent() {
  try {
    const raw = await fs.readFile(CONTENT_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export async function GET() {
  const data = await readContent()
  if (!data) {
    return NextResponse.json({ exists: false }, { status: 404 })
  }
  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    await fs.writeFile(CONTENT_FILE, JSON.stringify(body, null, 2), 'utf-8')
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
