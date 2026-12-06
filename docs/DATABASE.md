# ReliefGrid — Database Documentation

## Overview

ReliefGrid uses Amplify Gen 3 managed PostgreSQL 17. The schema is defined entirely through migration files in `migrations/`.

## Schema Summary

| Table | Description |
|---|---|
| `resource_categories` | Reference lookup for resource types |
| `communities` | Community locations (district-level only) |
| `user_profiles` | Extended profile data (auth managed by Amplify) |
| `organisations` | NGOs, government bodies, donor organisations |
| `resource_requests` | Community resource requests |
| `request_items` | Individual resource items within a request |
| `donation_offers` | Donor resource offers |
| `donation_items` | Individual items within a donation |
| `allocations` | Approved resource allocation records |
| `delivery_assignments` | Volunteer delivery assignments |
| `delivery_events` | Audit trail of delivery status changes |
| `notifications` | In-app notifications per user |
| `audit_logs` | Sensitive operation audit trail |
| `idempotency_records` | Duplicate submission prevention |

## Migrations

Migrations are in `migrations/` and apply in filename order.

| File | Description |
|---|---|
| `20261206000001_create_base_tables.sql` | All core tables, grants, RLS policies, seed data |

## Row-Level Security

Every table in `public` has RLS enabled. Key policies:

| Table | Policy | Rule |
|---|---|---|
| `resource_requests` | Select | Own drafts + all verified/submitted requests |
| `resource_requests` | Insert/Update | Own records only |
| `donation_offers` | Select | Own + all available/reserved |
| `allocations` | All | Authenticated users (server enforces role) |
| `user_profiles` | All | Own profile only |
| `notifications` | All | Own notifications only |
| `audit_logs` | Select | All authenticated (admin role enforced server-side) |

## Constraints

- `request_items.quantity_allocated <= quantity_requested` (check constraint)
- `request_items.quantity_delivered <= quantity_allocated` (check constraint)  
- `donation_items.quantity_reserved <= quantity_total` (check constraint)
- `allocations.donation_item_id + request_item_id` unique where status not rejected/cancelled
- `donation_offers.reference` unique
- `resource_requests.reference` unique
- `allocations.idempotency_key` unique

The unique index on allocations prevents duplicate active allocations for the same donation item and request item pair at the database level, regardless of application logic.

## Idempotency

Idempotency keys are generated client-side before submission and stored server-side. If the same key arrives twice (e.g., from a sync retry after a timeout), the server returns the existing result rather than creating a duplicate record.

## Data Separation

The demo environment uses synthetic data inserted by seed scripts. Production data and demo data are separated by environment (each Amplify environment has its own database branch).
