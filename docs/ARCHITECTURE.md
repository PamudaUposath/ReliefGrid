# ReliefGrid — Architecture

## System Overview

```mermaid
graph TB
    subgraph Client["Browser / PWA"]
        A[Next.js App Router] --> B[React Components]
        A --> C[Service Worker]
        C --> D[IndexedDB]
    end

    subgraph Amplify["AWS Amplify Gen 3"]
        E[Amplify Hosting\nNext.js 16 Adapter]
        F[Amplify Auth\nBetter Auth managed]
        G[Amplify Data API\nPostgREST-compatible]
        H[Managed PostgreSQL 17]
    end

    B --> |HTTPS| E
    B --> |SDK| F
    B --> |SDK| G
    E --> F
    E --> G
    F --> H
    G --> H

    subgraph Security["Security Layer"]
        I[Row-Level Security]
        J[JWT Auth]
        K[AWS WAF]
    end

    G --> I
    F --> J
    E --> K
```

## Component Architecture

### Frontend (Next.js 16 App Router)

```
app/
├── (public)/              # Public pages (no auth required)
│   ├── page.tsx           # Landing page
│   ├── privacy/           # Privacy policy
│   └── terms/             # Terms of use
├── (auth)/                # Auth layout group
│   ├── signin/
│   └── signup/
├── (app)/                 # Authenticated app layout
│   ├── dashboard/         # Role-specific dashboard
│   ├── requests/          # Resource request management
│   ├── donations/         # Donation management
│   ├── matching/          # Intelligent matching engine UI
│   ├── map/               # Resource Gap Radar
│   ├── volunteers/        # Volunteer management
│   └── admin/             # Admin panel
├── demo/                  # Public interactive demo
└── api/
    └── health/            # Health check endpoint
```

### Backend (Amplify Gen 3)

| Component | Description |
|---|---|
| **Auth** | Better Auth managed by Amplify. Email/password sign-in. JWT tokens. |
| **Data API** | PostgREST-compatible API generated from PostgreSQL schema. |
| **Database** | PostgreSQL 17 with RLS on every table. |
| **Migrations** | SQL files in `migrations/` applied in order. |

## Data Flow

### Resource Request Lifecycle

```
Community Rep → Submit Request (Draft)
                     ↓
              Coordinator Review
                     ↓
              Verified Request
                     ↓
         Matching Engine Recommendation
                     ↓
         Coordinator Approval (required)
                     ↓
         Allocation Created (inventory reserved)
                     ↓
         Volunteer Assignment
                     ↓
         Delivery Confirmation (recipient)
                     ↓
         Impact Statistics Updated
```

### Matching Engine

```
Verified Requests + Available Donations
           ↓
  For each Request Item × Donation Item:
    1. Category compatibility check
    2. Unit compatibility check
    3. Compute weighted score:
       - Urgency (30%)
       - Resource Coverage (25%)
       - Geographic Proximity (20%)
       - Waiting Time (15%)
       - Delivery Feasibility (10%)
    4. Generate explanation
           ↓
  Sort by score descending
           ↓
  Present to Coordinator for approval
           ↓
  Coordinator approves → Allocation created
  (inventory reserved atomically in DB)
```

## Database Schema

See [DATABASE.md](DATABASE.md) for the full entity-relationship documentation.

## Security Architecture

See [SECURITY.md](SECURITY.md) for security controls.

## Offline Architecture

```
User Action → Online? → Yes → API Call → Server Response
                   ↓
                  No
                   ↓
       Save Draft to IndexedDB
       Add to Pending Sync Queue
                   ↓
       Connection Restored?
                   ↓
            Sync Queue Processor
                   ↓
       POST to API with idempotency key
                   ↓
       Remove from queue on success
       Conflict detection on 409
```

## Infrastructure

| Resource | Service | Cost |
|---|---|---|
| Hosting | Amplify Gen 3 Basic | Free tier |
| Database | Amplify managed PostgreSQL | Free tier (100 BCU-hr/mo) |
| Auth | Amplify Auth | Free tier |
| CDN | CloudFront (via Amplify) | Free tier |
| WAF | AWS WAF (Amplify managed) | Included |
