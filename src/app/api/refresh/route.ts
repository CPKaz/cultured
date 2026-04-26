import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import { fetchNewRestaurants } from '@/lib/michelin'

export async function POST() {
  try {
    const restaurants = await fetchNewRestaurants()
    await kv.set('food:restaurants', restaurants)
    await kv.set('food:last_updated', new Date().toISOString())
    return NextResponse.json({ ok: true, count: restaurants.length })
  } catch (err) {
    console.error('[/api/refresh]', err)
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
