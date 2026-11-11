# Project conventions

- Use the shared public origin in `src/lib/seo.ts` for leaf canonical URLs, social page URLs and sitemap entries so they identify the same public pages.
- Keep service positioning in the existing capability data and homepage service cards; this keeps the portfolio project-centered without a separate pricing catalog.
- Keep the enquiry chat session-only with deterministic field validation and existing eligibility scoring; AI streams contextual replies but cannot submit or approve requests.
- Use native page views for route analytics and inline custom events at enquiry click and successful submission handlers to avoid duplicate views or personal analytics data.
- Keep native hero-wave timing and opacity calculations in a tested browser-safe helper; frame-time smoothing keeps pointer interaction consistent across refresh rates.