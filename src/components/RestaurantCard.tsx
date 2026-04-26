import { Restaurant } from '@/lib/michelin'

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const cuisineLabels = restaurant.cuisines.map(c => c.label).join(', ')
  const price = restaurant.price_category?.label ?? 'Price unavailable'
  const location = `${restaurant.city.name}, ${restaurant.region.name}`
  const fullUrl = `https://guide.michelin.com${restaurant.url}`

  return (
    <a
      href={fullUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-surface border border-border rounded hover:border-accent hover:bg-surface-raised transition-colors duration-150 overflow-hidden group"
    >
      <div className="aspect-[4/3] overflow-hidden bg-surface-raised">
        <img
          src={restaurant.main_image.url}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-200"
        />
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-text-primary mb-1 truncate">
          {restaurant.name}
        </h3>
        <p className="font-body text-sm text-text-secondary mb-2">{location}</p>
        <div className="flex items-center justify-between">
          <span className="font-body text-xs text-accent">{cuisineLabels}</span>
          <span className="font-body text-xs text-text-secondary">{price}</span>
        </div>
      </div>
    </a>
  )
}
