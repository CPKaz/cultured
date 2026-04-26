import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'

export async function GET() {
  try {
    const raw = await kv.get('food:restaurants')
    return NextResponse.json({
      type: typeof raw,
      isArray: Array.isArray(raw),
      length: Array.isArray(raw) ? (raw as unknown[]).length : null,
      preview: Array.isArray(raw) ? (raw as unknown[])[0] : raw,
    })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
