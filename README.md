# ReliefGrid

**Connecting community needs with available resources.**

> AWS Amplify Your Ideas Hackathon 2026/27 — #social-good

[![AWS Amplify](https://img.shields.io/badge/AWS-Amplify_Gen_3-orange)](https://aws.amazon.com/amplify/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## The Problem

During floods and community resource shortages, aid distribution is often inefficient. Some communities receive duplicate assistance while others receive nothing. Without coordination, good intentions lead to wasted resources and unmet needs.

## The Solution

ReliefGrid is an intelligent community relief coordination platform that connects donors, volunteers, community representatives and relief organisations. It uses a transparent weighted scoring engine to match verified community resource requests with available donations, tracks delivery confirmation and measures real impact.

**Key distinction:** ReliefGrid is not an emergency response service. It is a coordination tool that complements official emergency authorities.

---

## Key Features

| Feature | Description |
|---|---|
| **Role-based Access** | Donors, Community Reps, Volunteers, Coordinators and Admins — each with server-enforced permissions |
| **Intelligent Matching** | Transparent weighted scoring engine (urgency 30%, coverage 25%, proximity 20%, waiting time 15%, feasibility 10%) |
| **Resource Gap Radar** | Interactive map showing regional shortages, available resources and allocation status |
| **Offline-First PWA** | Works in low-bandwidth environments with IndexedDB drafts and sync queue |
| **Multilingual** | English, Sinhala and Tamil |
| **Impact Measurement** | Verified metrics: households assisted, delivery rates, shortage trends |
| **Public Demo** | Full featured demo without an account — judges can explore everything |
| **Row-Level Security** | Database-enforced access control, not just UI hiding |

---

## Architecture

```
Browser / PWA
     |
AWS Amplify Gen 3 Hosting (Next.js 16 adapter)
     |
Next.js App Router (Server Components + API Routes)
     |
Amplify Auth (Better Auth, managed)
     |
Amplify Data API (PostgREST-compatible)
     |
Amplify Managed PostgreSQL 17
```

For the full architecture diagram, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript strict mode) |
| Styling | Tailwind CSS 4, shadcn/ui primitives |
| Icons | Lucide React |
| Charts | Recharts |
| Maps | MapLibre GL JS (OpenStreetMap tiles) |
| Forms | React Hook Form + Zod validation |
| Backend | AWS Amplify Gen 3 |
| Auth | Amplify managed Better Auth |
| Database | Amplify managed PostgreSQL 17 |
| Client SDK | @aws-amplifygen3/backend-client-js |
| Offline | IndexedDB (idb library) + Service Worker |
| Testing | Vitest + Playwright |

---

## Local Development

### Prerequisites

- Node.js 22.12 or later
- npm 10 or later
- AWS CLI v2 (latest)
- Docker (for local backend)
- AWS credentials (`aws amplifygen3 app list` to verify)

### Setup

```bash
git clone https://github.com/reliefgrid/reliefgrid.git
cd reliefgrid

# Install dependencies
npm install --legacy-peer-deps

# Copy environment template
cp .env.example .env.local

# Start local development (frontend only — no backend required for demo mode)
npm run dev
```

### With Backend (requires Docker)

```bash
# Initialise the local backend
aws amplifygen3 local backend add

# Run backend + dev server together
aws amplifygen3 local run

# Apply database migrations
aws amplifygen3 local migration apply
```

---

## Database Setup

Migrations are in `migrations/`. They apply in filename order.

```bash
# View migration status
aws amplifygen3 local migration list

# Apply all pending migrations
aws amplifygen3 local migration apply

# Lint RLS policies
aws amplifygen3 local db lint --level error
```

See [docs/DATABASE.md](docs/DATABASE.md) for the full schema documentation.

---

## Deployment

### Preview Environment

```bash
# Verify credentials
aws amplifygen3 app list

# Create the app (first time only)
aws amplifygen3 create --name reliefgrid

# Deploy to preview
aws amplifygen3 deploy
```

### Production (requires explicit confirmation)

```bash
# Deploy to production — requires your confirmation
aws amplifygen3 deploy --env production
```

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for full deployment instructions.

---

## Security

- Server-enforced RBAC with row-level security in the database
- Input validation on all forms (Zod + server-side)
- No sensitive data in `NEXT_PUBLIC_*` variables
- Security headers on all responses (HSTS, CSP, X-Frame-Options)
- Audit log for all sensitive operations

See [docs/SECURITY.md](docs/SECURITY.md) and [SECURITY.md](SECURITY.md) for the security policy.

---

## Testing

```bash
# Unit tests
npm run test

# Type checking
npm run type-check

# Linting
npm run lint

# End-to-end tests (requires running server)
npm run test:e2e
```

See [docs/TESTING.md](docs/TESTING.md) for test coverage details.

---

## Operational Costs

Based on the AWS Amplify Basic (Free) plan:

| Resource | Free Tier | Estimated Usage |
|---|---|---|
| Hosting | 5 GB storage, 15 GB bandwidth/month | Well within limits |
| Backend compute | 100 BCU-hours/month | Sufficient for demo/hackathon |
| Database storage | 1 GB | Sufficient |
| Auth | Included | Included |

**Estimated monthly cost during judging period: $0** (Basic plan).

> ⚠️ Note: The Amplify backend pauses after 7 days of inactivity on the free plan. Run `aws amplifygen3 backend resume` before demonstrations. See the maintenance checklist in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

See [docs/COST-ANALYSIS.md](docs/COST-ANALYSIS.md) for detailed cost breakdown.

---

## Known Limitations

1. **Backend not configured locally by default** — The public demo runs with synthetic data without a backend connection. Full features require Amplify backend setup.
2. **Map tiles** — Uses OpenStreetMap tiles; subject to OpenStreetMap usage policy. For production use, consider a hosted tile service.
3. **Email notifications** — Requires SMTP configuration or Amazon SES integration (not on free tier by default).
4. **Translations** — Sinhala and Tamil translations are basic and have not been professionally validated.
5. **Backend sleep** — Free plan backends sleep after 5 minutes of inactivity and pause after 7 days. Plan for warm-up during demonstrations.

---

## Future Improvements

- SMS notifications for communities without reliable internet
- Multi-organisation support with organisation-level dashboards
- Real-time collaborative allocation (WebSocket or polling)
- AI-enhanced shortage prediction (using historical patterns)
- Integration with official government databases
- Mobile applications (React Native)
- Multilingual community contribution tools

---

## Hackathon Submission

This project was built for the **AWS Amplify Your Ideas Hackathon 2026/27** in the **#social-good** category.

Evidence and submission materials are in `docs/`:
- [docs/HACKATHON-SUBMISSION.md](docs/HACKATHON-SUBMISSION.md)
- [docs/BUILDER-CENTER-ARTICLE.md](docs/BUILDER-CENTER-ARTICLE.md)
- [docs/DEMO-VIDEO-SCRIPT.md](docs/DEMO-VIDEO-SCRIPT.md)
- [docs/evidence/](docs/evidence/)

---

## License

[MIT](./LICENSE) — See LICENSE file for details.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

*ReliefGrid is not an official emergency response service. In an emergency, always contact local emergency authorities first.*
