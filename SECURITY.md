# Security Policy

## Supported Versions

| Version | Supported |
|---|---|
| 1.0.x | ✅ |

## Reporting a Vulnerability

If you discover a security vulnerability in ReliefGrid, please report it responsibly:

1. **Do not** open a public GitHub issue for security vulnerabilities.
2. Email the details to: **security@reliefgrid.app** (or the project owner's contact).
3. Include a description of the vulnerability, steps to reproduce and the potential impact.
4. We will acknowledge receipt within 48 hours and aim to provide a fix within 7 days for critical issues.

## Security Principles

ReliefGrid is built with the following security principles:

### Authentication and Authorisation
- Role-based access control enforced at the server and database level
- Row-level security (RLS) policies on every database table
- Users cannot assign themselves privileged roles (coordinator, admin)
- Session tokens managed by Amplify Auth (Better Auth)

### Data Protection
- Input validation on all forms (Zod) and server-side
- Parameterised database queries via PostgREST
- XSS prevention via React's default escaping
- Security headers on all responses (HSTS, X-Content-Type-Options, X-Frame-Options)
- Sensitive data never stored in `NEXT_PUBLIC_*` environment variables

### Privacy
- Location data stored at district level only — no exact residential addresses
- Anonymised public views of community needs
- Data minimisation principles applied
- IndexedDB cache cleared on logout

### Infrastructure
- AWS Amplify Gen 3 managed infrastructure
- Secrets managed via Amplify environment variables (not in code)
- HTTPS enforced by Amplify hosting
- Managed WAF (AWS WAF) on all Amplify deployments

## Scope

The following are within scope for security reports:
- SQL injection or database access vulnerabilities
- Authentication bypass
- Privilege escalation
- Cross-site scripting (XSS)
- Cross-site request forgery (CSRF)
- Sensitive data exposure

## Out of Scope

- Vulnerabilities in third-party dependencies (report to upstream)
- Denial of service attacks
- Social engineering

*This is a hackathon project and may not reflect production-grade security at all points. The described policies represent design intent.*
