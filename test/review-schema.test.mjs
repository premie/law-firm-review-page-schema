import assert from 'node:assert/strict'
import fs from 'node:fs'
import { buildReviewSchema, summarizeSchema, normalizeRating } from '../src/review-schema.mjs'

const sample = JSON.parse(fs.readFileSync(new URL('../examples/sample-reviews.json', import.meta.url), 'utf8'))
const schema = buildReviewSchema(sample)
const summary = summarizeSchema(schema)

assert.equal(schema['@context'], 'https://schema.org')
assert.equal(summary.businessName, 'Example Injury Law Firm')
assert.equal(summary.reviewCount, 3)
assert.equal(summary.aggregateRating.ratingValue, '5')
assert.equal(summary.aggregateRating.reviewCount, '95')

const localBusiness = schema['@graph'][0]
assert.equal(localBusiness['@type'], 'LocalBusiness')
assert.equal(localBusiness.url, 'https://example.test/')
assert.equal(localBusiness.aggregateRating['@type'], 'AggregateRating')

const review = schema['@graph'].find((item) => item['@type'] === 'Review')
assert.equal(review.author['@type'], 'Person')
assert.equal(review.reviewRating.bestRating, '5')
assert.equal(review.itemReviewed.name, 'Example Injury Law Firm')

assert.equal(normalizeRating(7), 5)
assert.equal(normalizeRating(0), 1)
assert.equal(normalizeRating('bad', 4), 4)

const limited = buildReviewSchema(sample, { maxReviews: 1 })
assert.equal(summarizeSchema(limited).reviewCount, 1)

console.log('review-schema.test.mjs passed')
