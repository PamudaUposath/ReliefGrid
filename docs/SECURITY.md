# ReliefGrid — Security Documentation

## Authentication

- Managed by Amplify Gen 3 Better Auth
- Email/password with minimum 8-character passwords
- JWT tokens issued per session
- No session tokens stored in localStorage (managed by auth library)
- Password reset via email

## Authorisation

### Role Hierarchy

```
public (unauthenticated)
  └── donor
  └── community_rep
  └── volunteer
      └── coordinator
          └── admin
```

Roles are assigned by administrators. Users cannot self-assign coordinator or admin roles.

### Server Enforcement

Permissions are enforced at three levels:
1. **Route level** — authenticated routes redirect unauthenticated users
2. **API level** — server validates role before every operation
3. **Database level** — row-level security policies enforce access regardless of application logic

### Row-Level Security

Every table has RLS enabled. `USING (true)` is never used on private data. RLS is never disabled to fix access issues.

## Input Validation

- All form inputs validated with Zod schemas (client + server)
- Maximum lengths enforced on all text fields
- SQL injection prevented by PostgREST parameterised queries
- XSS prevented by React's default escaping
- `sanitiseInput()` strips `<`, `>`, `javascript:` and event handlers from text

## HTTP Security Headers

Applied to all responses via `next.config.ts`:

| Header | Value |
|---|---|
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(self)` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |

## Secrets Management

- Secrets stored in Amplify environment variables (`var set NAME --secret`)
- Never committed to code or `.env` files
- Never in `NEXT_PUBLIC_*` variables
- `.secrets/` folder is gitignored

## Privacy Controls

- Location data at district level only — no exact residential addresses
- Anonymised public views of community needs
- Personal contact information not shared publicly
- Data minimisation: only fields necessary for coordination
- National identity numbers never collected

## Offline Security

- IndexedDB stores only draft request data (no auth tokens)
- Sync queue cleared on logout
- Idempotency keys prevent duplicate submissions from retries
- No sensitive data in browser cache

## Audit Trail

All sensitive operations log to `audit_logs`:
- Request verification
- Allocation approval/rejection
- Delivery confirmation
- Role changes
- User management actions

## Known Limitations

1. The demo mode allows exploring the application without credentials — by design, but demo data must be kept synthetic.
2. The free-tier Amplify WAF uses managed rule groups; custom rules require a paid plan.
3. Rate limiting is handled at the Amplify infrastructure level; application-level rate limiting is not implemented in this version.
