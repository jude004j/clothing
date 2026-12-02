# Backend Integration Notes

THREADLAB is a frontend-only portfolio demonstration. Catalogue changes, checkout, orders, and admin actions live in React memory; refreshes reset them. The admin route has no authentication, and payment controls never collect card details. Browser-side upload checks improve preview reliability but are not a security boundary.

## Integration Boundaries

- Replace `src/services/catalogService.js` with an API client while keeping product data out of UI components.
- Move cart pricing, inventory checks, coupons, order creation, and status transitions to trusted server endpoints. The server must recalculate prices and authorize every mutation.
- Use a payment provider's hosted or tokenized flow. Never send or store raw card data in this app.
- Authenticate and authorize admin operations on the server; do not treat hidden routes or client checks as access control.
- Validate uploaded bytes, actual media type, dimensions, and size server-side; scan as appropriate and store artwork in private object storage with scoped access and retention rules.
- Minimize customer data, define retention and deletion behavior, and protect it in transit and at rest. Do not persist customer details in browser storage.

## Traffic and Data Growth

- Serve versioned static assets through a CDN with cache-control headers; use immutable caching for fingerprinted assets and shorter caching for HTML.
- Keep API instances stateless behind a load balancer. Add health checks, timeouts, bounded retries, and rate limits per identity and operation.
- Cache public catalogue reads where safe; invalidate or version cache entries when products change. Do not cache personalized order or customer responses publicly.
- Choose a database after measuring access patterns. Add indexes for catalogue filters and order lookup, connection pooling, backups, migration discipline, and monitored capacity limits.
- Add request tracing, structured logs with sensitive fields redacted, error monitoring, and load tests before making capacity claims.

These are future implementation requirements, not capabilities supplied by this demo. No unlimited-traffic or production-security guarantee is implied.