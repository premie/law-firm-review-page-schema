# Law Firm Review Page Schema

Maintained by [Conduit Law](https://conduit.law/reviews), this public-safe package demonstrates how a law firm review page can generate lightweight `Review` and `AggregateRating` JSON-LD from a simple review data shape.

It is intentionally generic. It does **not** include Conduit Law's private site code, Airtable configuration, Google Place IDs, real reviewer names, real review text, client data, matter data, API keys, or private review-sync scripts.

## What this does

- Accepts a public-safe JSON review source.
- Builds Schema.org JSON-LD with:
  - `LocalBusiness`
  - `AggregateRating`
  - `Review`
  - `Rating`
- Limits review output so the page does not bloat from embedding every review.
- Keeps profile photos out of schema by default.
- Provides a dependency-free CLI and test suite.

## Quick start

Run with Node 18+:

```bash
npm test
npm run schema:sample
```

Expected summary:

```text
Law Firm Review Page Schema Summary
business: Example Injury Law Firm
schema reviews: 3
aggregate rating: 5/5
aggregate count: 95
```

## Source shape

```json
{
  "business": {
    "name": "Example Injury Law Firm",
    "url": "https://example.test/reviews",
    "id": "https://example.test/#organization",
    "sameAs": "https://example.test/"
  },
  "rating": 5.0,
  "user_ratings_total": 95,
  "reviews": [
    {
      "author_name": "Sample Reviewer A",
      "rating": 5,
      "text": "The team communicated clearly, explained each step, and helped me stay organized.",
      "time": 1735689600,
      "source": "Google Maps",
      "review_url": "https://example.test/review/a"
    }
  ]
}
```

## Public-safety notes

Do not commit private review exports or production sync data into a public repo. If you adapt this pattern, scrub:

- Real reviewer names unless you have a public/rightful source and reason to include them.
- Google Place IDs and review IDs if they are not meant to be redistributed.
- Airtable base IDs, table IDs, API keys, and webhook URLs.
- Client/matter data, case facts, phone numbers, medical details, or claim information.

## License

MIT
