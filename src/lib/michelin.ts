export interface Restaurant {
  name: string
  area_name: string
  region: { name: string; slug: string }
  city: { name: string }
  cuisines: { label: string; slug: string }[]
  price_category: { label: string; slug: string } | null
  michelin_award: string
  main_image: { url: string }
  url: string
  slug: string
}

export async function fetchNewRestaurants(): Promise<Restaurant[]> {
  const url =
    'https://8nvhrd7onv-dsn.algolia.net/1/indexes/*/queries' +
    '?x-algolia-agent=Algolia%20for%20JavaScript%20(4.19.1)%3B%20Browser%20(lite)' +
    '&x-algolia-api-key=3222e669cf890dc73fa5f38241117ba5' +
    '&x-algolia-application-id=8NVHRD7ONV'

  const body = {
    requests: [{
      indexName: 'prod-restaurants-en',
      params: [
        'hitsPerPage=100',
        'facetFilters=%5B%5B%22country.cname%3Aunited-states%22%5D%2C%5B%22new_table%3A1%22%5D%5D',
        'attributesToRetrieve=%5B%22name%22%2C%22area_name%22%2C%22region%22%2C%22city%22%2C%22cuisines%22%2C%22price_category%22%2C%22michelin_award%22%2C%22main_image%22%2C%22url%22%2C%22slug%22%5D',
        'filters=status%3APublished',
      ].join('&'),
    }],
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Origin': 'https://guide.michelin.com',
      'Referer': 'https://guide.michelin.com/',
    },
    body: JSON.stringify(body),
  })

  const data = await res.json()
  return data.results[0].hits as Restaurant[]
}
