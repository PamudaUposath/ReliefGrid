# ReliefGrid — Deployment Guide

## Status

| Step | Status | Notes |
|---|---|---|
| AWS CLI installed | ✅ v2.37.4 | |
| Amplify skill installed | ✅ v3 | Installed to Kiro skills |
| `aws amplifygen3` command | ⚠️ See note | Requires CLI update — see below |
| AWS credentials | ⚠️ Expired | Re-authenticate with `aws login` |
| `amplify.jsonc` config | ✅ | Present in repository root |
| Production build | ✅ | 18 routes, 0 errors |
| Preview deployment | ⏳ | Blocked on credential re-auth |

**Note on `aws amplifygen3`**: The Amplify skill documents this as a subcommand of the AWS CLI. If the installed CLI version does not yet include `amplifygen3` as a subcommand, update to the absolute latest AWS CLI v2 from https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html

---

## Prerequisites

```bash
# Verify AWS CLI version (needs latest v2)
aws --version

# Authenticate
aws login

# Verify credentials
aws sts get-caller-identity
```

---

## Step 1 — Create the App

Run from the project root (where `amplify.jsonc` lives):

```bash
aws amplifygen3 create --name reliefgrid
```

This command:
- Detects Next.js and sets `deploy.build` to `npx @aws-amplifygen3/adapter-nextjs`
- Writes/updates `amplify.jsonc`
- Creates the app in your AWS account

> **Note:** If `amplify.jsonc` already exists (it does — committed in this repo), the CLI uses it instead of creating a new one.

---

## Step 2 — Add Backend

```bash
# Add backend (database + auth + data API)
aws amplifygen3 local backend add

# Install Docker and run locally first (optional but recommended)
aws amplifygen3 local run

# Apply migrations locally
aws amplifygen3 local migration apply

# Lint RLS policies
aws amplifygen3 local db lint --level error
```

---

## Step 3 — Deploy to Preview

```bash
aws amplifygen3 deploy
```

Expected output:
```
Visit:    https://preview-XXXXXX--reliefgrid.amplify.app/
```

This deploys:
- Next.js application (built with `@aws-amplifygen3/adapter-nextjs`)
- Backend (database migrations applied, auth configured)

---

## Step 4 — Verify Preview

After deployment:
1. Open the `Visit:` URL
2. Navigate to `/api/health` — should return `{"status":"ok"}`
3. Navigate to `/demo` — demo page should load
4. Navigate to `/dashboard` — dashboard should show synthetic data
5. Test on mobile viewport

---

## Step 5 — Production Deployment

> ⚠️ **Requires explicit confirmation** per Amplify skill rules.

```bash
# This command will pause and ask for your yes before proceeding
aws amplifygen3 deploy --env production
```

---

## Environment Variables

Set secrets (not in `amplify.jsonc`):

```bash
# Backend secrets (scope: BACKEND only — never browser-visible)
# Example for custom SMTP:
printf %s "$SMTP_PASSWORD" | aws amplifygen3 var set SMTP_PASSWORD --secret --scope BACKEND --env production
```

---

## Maintenance During Judging Period

The Amplify Basic plan pauses backends after **7 days of inactivity**.

**Checklist before every demonstration:**
1. Run `aws amplifygen3 app get --app reliefgrid` to check status
2. If backend is paused: `aws amplifygen3 backend resume`
3. Wait for backend to wake (~10-30 seconds for first request after sleep)
4. Verify `/api/health` returns 200
5. Test the demo page

**Weekly maintenance:**
- Check backend status every 5-6 days
- Resume if needed before the 7-day pause threshold

---

## Rollback

```bash
# Roll back the web deployment (does NOT roll back the database)
aws amplifygen3 deployment rollback --env production
```

> ⚠️ Web rollback does NOT roll back database migrations. Never deploy destructive migrations to production without a backup plan.

---

## Monitoring

```bash
# Get runtime logs
aws amplifygen3 logs get

# Get access logs
aws amplifygen3 logs get --log-type access --since 1h

# Get backend metrics
aws amplifygen3 app get --app reliefgrid
```
