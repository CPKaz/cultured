import { kv } from '@vercel/kv'
import RestaurantGrid from '@/components/RestaurantGrid'
import SummaryBlock from '@/components/SummaryBlock'
import { Restaurant } from '@/lib/michelin'

export const dynamic = 'force-dynamic'

export default async function FoodPage() {
  let restaurants: Restaurant[] = []
  let lastUpdated: string | null = null
  let summary: string | null = null

  try {
    restaurants = (await kv.get<Restaurant[]>('food:restaurants')) ?? []
    lastUpdated = await kv.get<string>('food:last_updated')
    summary = await kv.get<string>('food:summary')
  } catch {
    // KV not configured
  }

  return (
    <>
      {summary && <SummaryBlock summary={summary} />}

      <div className="mb-6">
        <h2 className="font-display text-xl font-semibold text-text-primary mb-1">
          Recent Michelin Additions
        </h2>
        {lastUpdated && (
          <p className="font-body text-xs text-text-secondary">
            Updated {new Date(lastUpdated).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        )}
      </div>

      <RestaurantGrid restaurants={restaurants} />
    </>
  )
}
