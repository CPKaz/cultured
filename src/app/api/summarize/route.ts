import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import { analyzeRestaurants } from '@/lib/analyze'
import { generateSummaries } from '@/lib/summarize'
import { Restaurant } from '@/lib/michelin'

export async function POST() {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set' }, { status: 500 })
  }

  try {
    const restaurants = (await kv.get<Restaurant[]>('food:restaurants')) ?? []
    if (!restaurants.length) {
      return NextResponse.json({ error: 'No restaurant data in KV — run /api/refresh first' }, { status: 400 })
    }

    const analysis = analyzeRestaurants(restaurants)
    const summary = await generateSummaries(analysis)
    await kv.set('food:summary', summary)

    return NextResponse.json({ ok: true, summary })
  } catch (err) {
    console.error('[/api/summarize]', err)
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
