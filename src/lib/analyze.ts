import { Restaurant } from './michelin'

export interface FoodAnalysis {
  topCuisines: { label: string; count: number }[]
  priceDistribution: { label: string; count: number; slug: string }[]
  topRegions: { name: string; count: number }[]
  totalCount: number
}

export function analyzeRestaurants(restaurants: Restaurant[]): FoodAnalysis {
  const cuisineCounts: Record<string, number> = {}
  const priceCounts: Record<string, { slug: string; label: string; count: number }> = {}
  const regionCounts: Record<string, number> = {}

  for (const r of restaurants) {
    for (const c of r.cuisines) {
      cuisineCounts[c.label] = (cuisineCounts[c.label] ?? 0) + 1
    }
    if (r.price_category) {
      const slug = r.price_category.slug
      priceCounts[slug] = {
        slug,
        label: r.price_category.label,
        count: (priceCounts[slug]?.count ?? 0) + 1,
      }
    }
    const region = r.region.name
    regionCounts[region] = (regionCounts[region] ?? 0) + 1
  }

  const sortByCount = (obj: Record<string, number>) =>
    Object.entries(obj)
      .sort(([, a], [, b]) => b - a)
      .map(([label, count]) => ({ label, count }))

  return {
    topCuisines: sortByCount(cuisineCounts).slice(0, 8),
    priceDistribution: Object.values(priceCounts).sort((a, b) => b.count - a.count),
    topRegions: sortByCount(regionCounts).slice(0, 5).map(({ label, count }) => ({ name: label, count })),
    totalCount: restaurants.length,
  }
}
