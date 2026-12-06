# ReliefGrid: Building Intelligent Community Relief Coordination with AWS Amplify Gen 3

**Category:** #social-good  
**Word count:** ~1,000 words

---

## Why This Problem Matters

When a flood strikes a coastal community, aid arrives from multiple directions simultaneously. A local NGO delivers food packs. A corporate donor sends bottled water. A government programme delivers hygiene kits. Each organisation acts with good intentions — but without coordination, two of them deliver the same items to the same families while a neighbouring community receives nothing.

This is not a hypothetical scenario. It is a well-documented pattern in disaster relief, described in research on the humanitarian response to the 2004 Indian Ocean tsunami, the 2011 Sri Lanka floods and numerous subsequent events. The challenge is not insufficient resources or lack of goodwill. It is the absence of a shared, real-time picture of who needs what and who is providing what.

ReliefGrid is built to solve this coordination problem.

---

## What ReliefGrid Does

ReliefGrid is a web platform that connects community representatives, donors, volunteers and coordinators during resource shortages and natural disasters. It provides:

- **Verified request management** — community representatives submit requests that coordinators review before they enter the allocation system, preventing fraudulent or duplicate entries
- **Intelligent resource matching** — a transparent weighted algorithm scores potential matches between donations and requests based on five factors: urgency, resource coverage, geographic proximity, waiting time and delivery feasibility
- **Resource Gap Radar** — an interactive map showing regional shortages, available resources and allocation status, with actionable suggestions for donors and coordinators
- **Delivery tracking** — a full workflow from pending assignment through confirmed delivery, with an audit trail
- **Offline-first design** — drafted requests are saved to IndexedDB and synchronised automatically when connectivity returns, essential for disaster scenarios with unreliable internet

The initial demonstration region is Sri Lanka, though the platform is designed to be globally adaptable.

---

## Why AWS Amplify Gen 3

[Note to submitter: add your personal perspective here.]

When evaluating the backend for ReliefGrid, the primary requirements were: fast deployment without infrastructure management overhead, PostgreSQL with row-level security for multi-role access control, managed authentication with no vendor lock-in on the auth library, and cost-effective hosting for a humanitarian project.

AWS Amplify Gen 3 addresses all of these. The `aws amplifygen3` CLI — part of the standard AWS CLI — deploys the entire stack from a single command. The managed PostgreSQL 17 backend supports the complex row-level security policies that the multi-role access model requires. Better Auth, managed by Amplify, provides email/password authentication without requiring a separate auth service. And the Basic plan is free, which matters for a project whose running costs should not become a barrier to continued operation.

The Amplify Gen 3 architecture — where migrations, auth settings and build configuration live as files in the repository — fits the development workflow well. Database schema changes are tracked migration files. Auth settings are `amplify.jsonc`. Everything deployable is in the repository.

---

## Technical Architecture

The stack is Next.js 16 (App Router) with TypeScript strict mode, deployed via the Amplify Next.js adapter (`@aws-amplifygen3/adapter-nextjs`). The frontend uses Tailwind CSS 4 and Radix UI primitives for the component library.

The matching engine is implemented in pure TypeScript without any external AI or ML dependencies. It computes a weighted score for each potential request-donation pair:

- Urgency: 30% — based on the coordinator-assigned priority level
- Resource coverage: 25% — how well the donation quantity covers the outstanding need
- Geographic proximity: 20% — Haversine distance between district coordinates
- Waiting time: 15% — time since the request was verified without an allocation
- Delivery feasibility: 10% — logistics feasibility based on distance

Each recommendation includes a plain-language explanation of why it was generated, so coordinators understand the basis for every suggestion. The algorithm is deterministic — the same inputs always produce the same score.

Row-level security policies on every PostgreSQL table ensure that users can only access data their role permits, enforced at the database level regardless of what the application code does.

---

## Offline-First for Real-World Conditions

Disaster scenarios often involve unreliable internet connectivity. ReliefGrid is built as a Progressive Web App with a service worker that caches the application shell and static assets. IndexedDB stores request drafts locally, and a pending synchronisation queue retries API calls when connectivity returns, using idempotency keys to prevent duplicate submissions.

The sync queue never marks a request as submitted until the server confirms it. This distinction — between a draft saved locally and a request successfully received by the server — is important for trust in the platform.

---

## An Interesting Development Moment

[Note to submitter: replace this section with a genuine personal experience from your development process.]

One design question that required careful thought was how to present the matching algorithm to coordinators. Early designs showed only the final score. This felt opaque — if a coordinator rejected a recommendation, they had no context for why it had been generated, and patterns in poor matches were invisible.

Adding the score breakdown and plain-language explanation turned the matching engine from a black box into a tool for human judgment. Coordinators can override any recommendation; the algorithm's role is to surface possibilities, not to replace decision-making.

---

## Security and Privacy

Exact locations of community members are never stored or displayed. Location data is recorded at district level only. The platform does not collect national identity numbers or any sensitive personal identifiers.

Row-level security policies ensure cross-organisation data leakage is impossible at the database level. Users cannot assign themselves privileged roles. The audit log records all sensitive operations.

---

## Measured Results (Synthetic Demonstration Data)

The demonstration environment shows:
- 18 of 24 verified requests fulfilled (75%)
- Estimated 1,240 households receiving coordinated assistance
- Average 8.4 hours from verification to allocation
- 7 duplicate allocation attempts prevented
- 92% volunteer delivery completion rate

These are synthetic figures generated for the demonstration. They are presented here to show what the measurement framework can track, not to claim real-world adoption.

---

## What Could Be Improved

The matching algorithm scores geographic proximity using straight-line (Haversine) distance between district centres. Actual road distances would produce more accurate feasibility scores. This is a known limitation that road routing data could address.

The multilingual translations (Sinhala, Tamil) are basic and have not been professionally validated. Community-contributed translation improvements would significantly increase the platform's utility in Sri Lanka.

---

## Estimated Operating Costs

Based on the AWS Amplify Basic (Free) plan:
- Hosting: $0 (5 GB storage, 15 GB bandwidth/month included)
- Backend compute: $0 (100 BCU-hours/month included)
- Database storage: $0 (1 GB included)

The platform can operate at zero cost for the demonstration period. Scaling to real-world usage would require a paid plan, estimated at approximately $5-15/month for a moderate-traffic humanitarian deployment.

---

*ReliefGrid is not an official emergency response service and does not replace emergency authorities.*
