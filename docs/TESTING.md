# ReliefGrid — Testing Documentation

## Test Results

### Unit Tests (Vitest)

**Latest run: 44/44 passed, 0 failed**

| Test Suite | Tests | Status |
|---|---|---|
| Matching Engine — `computeMatchScore` | 9 | ✅ All pass |
| Matching Engine — `generateRecommendations` | 9 | ✅ All pass |
| Matching Engine — `calculateShortages` | 3 | ✅ All pass |
| Matching Engine — Priority Calculations | 4 | ✅ All pass |
| Utility Functions | 19 | ✅ All pass |
| **Total** | **44** | **✅ 44/44** |

### TypeScript Type Checking

**Result: 0 errors, 0 warnings**

```bash
npm run type-check
# → Exit 0
```

### Production Build

**Result: Successful — 18 routes built**

```
Route (app)
├ ○ /                           (landing page)
├ ○ /_not-found
├ ○ /admin
├ ƒ /api/health
├ ○ /dashboard
├ ○ /demo
├ ○ /donations
├ ○ /map
├ ○ /matching
├ ○ /privacy
├ ○ /requests
├ ƒ /requests/[id]
├ ○ /requests/new
├ ○ /signin
├ ○ /signup
├ ○ /terms
└ ○ /volunteers
```

## Running Tests

```bash
# Unit tests (single run)
npm run test

# Unit tests (watch mode)
npm run test:watch

# Type checking
npm run type-check

# Linting
npm run lint

# Production build
npm run build
```

## Test Coverage Areas

### Matching Engine

- ✅ Incompatible categories return zero score
- ✅ Incompatible units return zero coverage score
- ✅ Priority maps correctly to urgency score (critical=100, high=75, medium=45, low=20)
- ✅ Same district gives maximum proximity score
- ✅ Distant districts give lower proximity score
- ✅ Zero total when demand already met
- ✅ Zero total when supply exhausted
- ✅ Unverified requests excluded from recommendations
- ✅ Cancelled donations excluded from recommendations
- ✅ Recommendations sorted by score descending
- ✅ Deterministic — same inputs always same outputs
- ✅ Suggested quantity = min(available, remaining need)
- ✅ Fully allocated items generate no recommendations
- ✅ Zero-quantity items handled gracefully
- ✅ Shortages aggregated correctly per district
- ✅ Fulfilled requests excluded from shortage calculation

### Utility Functions

- ✅ Number formatting (K/M suffixes)
- ✅ Percentage calculation (zero division)
- ✅ Haversine distance (same point = 0, Colombo-Kandy ≈ 100km)
- ✅ Reference generation (format, uniqueness)
- ✅ String truncation
- ✅ Input sanitisation (XSS prevention)
- ✅ Value clamping

## End-to-End Tests (Planned)

E2E tests with Playwright require a running server. Script stubs are in `tests/e2e/`.

Key workflows to cover:
- Public landing page loads and CTA works
- Demo mode launches and shows synthetic data
- Coordinator can view and approve a matching recommendation
- Community rep can submit a request form
- Volunteer can advance delivery status
- Language switcher changes displayed text
- Mobile navigation opens and closes

```bash
# Run e2e tests (requires server running)
npm run test:e2e
```
