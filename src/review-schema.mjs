export function normalizeRating(value, fallback = 5) {
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.max(1, Math.min(5, n))
}

export function buildReviewSchema(input, options = {}) {
  const maxReviews = Number.isInteger(options.maxReviews) ? options.maxReviews : 15
  const business = input.business ?? {}
  const businessName = business.name ?? 'Example Law Firm'
  const businessUrl = business.url ?? 'https://example.test/reviews'
  const businessId = business.id ?? `${businessUrl.replace(/\/$/, '')}#organization`
  const sameAs = business.sameAs ?? businessUrl

  const sourceReviews = Array.isArray(input.reviews) ? input.reviews : []
  const schemaReviews = sourceReviews
    .filter((review) => normalizeRating(review.rating) >= 4 && String(review.text ?? '').trim().length > 0)
    .slice(0, maxReviews)
    .map((review) => {
      const source = review.source === 'Avvo' ? 'Avvo' : 'Google'
      const publisherUrl = source === 'Avvo' ? 'https://www.avvo.com' : 'https://www.google.com/maps'
      const date = new Date(Number(review.time ?? Date.now() / 1000) * 1000).toISOString()
      const schemaReview = {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: String(review.author_name ?? 'Anonymous reviewer'),
        },
        datePublished: date,
        reviewBody: String(review.text).trim(),
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(normalizeRating(review.rating)),
          bestRating: '5',
          worstRating: '1',
        },
        publisher: {
          '@type': 'Organization',
          name: source,
          url: publisherUrl,
          sameAs: publisherUrl,
        },
        itemReviewed: {
          '@type': 'LocalBusiness',
          '@id': businessId,
          name: businessName,
          url: sameAs,
        },
        inLanguage: 'en-US',
      }
      if (review.review_url) schemaReview.url = String(review.review_url)
      return schemaReview
    })

  const totalReviews = Number(input.user_ratings_total ?? sourceReviews.length)
  const averageRating = normalizeRating(input.rating ?? 5)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: businessName,
        url: sameAs,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: averageRating.toFixed(1).replace(/\.0$/, ''),
          bestRating: '5',
          worstRating: '1',
          ratingCount: String(totalReviews),
          reviewCount: String(totalReviews),
        },
      },
      ...schemaReviews,
    ],
  }
}

export function summarizeSchema(schema) {
  const graph = Array.isArray(schema['@graph']) ? schema['@graph'] : []
  const localBusiness = graph.find((item) => item['@type'] === 'LocalBusiness')
  const reviews = graph.filter((item) => item['@type'] === 'Review')
  return {
    businessName: localBusiness?.name ?? null,
    reviewCount: reviews.length,
    aggregateRating: localBusiness?.aggregateRating ?? null,
    hasContext: schema['@context'] === 'https://schema.org',
  }
}
