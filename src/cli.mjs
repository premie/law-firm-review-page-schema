#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { buildReviewSchema, summarizeSchema } from './review-schema.mjs'

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

const inputPath = process.argv[2]
if (!inputPath) {
  console.error('Usage: node src/cli.mjs examples/sample-reviews.json')
  process.exit(1)
}

const input = readJson(path.resolve(inputPath))
const schema = buildReviewSchema(input)
const summary = summarizeSchema(schema)

console.log('Law Firm Review Page Schema Summary')
console.log(`business: ${summary.businessName}`)
console.log(`schema reviews: ${summary.reviewCount}`)
console.log(`aggregate rating: ${summary.aggregateRating.ratingValue}/${summary.aggregateRating.bestRating}`)
console.log(`aggregate count: ${summary.aggregateRating.reviewCount}`)
console.log('')
console.log(JSON.stringify(schema, null, 2))
