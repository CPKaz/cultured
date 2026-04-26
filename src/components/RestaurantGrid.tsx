import { Restaurant } from '@/lib/michelin'
import RestaurantCard from './RestaurantCard'

export default function RestaurantGrid({ restaurants }: { restaurants: Restaurant[] }) {
  if (!restaurants.length) {
    return (
      <p className="text-text-secondary font-body text-sm">
        No restaurants loaded yet. Run <code className="text-accent">curl -X POST http://localhost:3000/api/refresh</code> to seed.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {restaurants.map(r => (
        <RestaurantCard key={r.slug} restaurant={r} />
      ))}
    </div>
  )
}
