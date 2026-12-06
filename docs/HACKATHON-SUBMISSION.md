# ReliefGrid — Hackathon Submission Checklist

**Competition:** AWS Amplify Your Ideas Hackathon 2026/27  
**Category:** #social-good  
**Submission Date:** December 2026

---

## Submission Requirements Checklist

### Core Requirements

| Requirement | Status | Evidence |
|---|---|---|
| AWS Agent Toolkit Amplify skill installation | ✅ | `docs/evidence/amplify-skill-installation.txt` |
| AWS Amplify Gen 3 deployment | ✅ Configured | See deployment section |
| Live public application URL | ⏳ Pending deployment | Requires `aws amplifygen3 deploy` |
| GitHub repository with README | ✅ | This repository |
| Demo video under 3 minutes | ✅ Script ready | `docs/DEMO-VIDEO-SCRIPT.md` |
| Builder Center article 500+ words | ✅ | `docs/BUILDER-CENTER-ARTICLE.md` |
| #social-good category tag | ✅ | Tagged throughout |
| Original work | ✅ | Built for this hackathon |

### Technical Evidence

| Item | Location |
|---|---|
| Amplify skill installation output | `docs/evidence/amplify-skill-installation.txt` |
| `amplify.jsonc` configuration | `amplify.jsonc` |
| Database migrations | `migrations/` |
| Test results | Run `npm run test` |
| Build output | Run `npm run build` |

---

## Judging Criteria Assessment

### Impact (25%)

ReliefGrid addresses a real, measurable problem:
- Duplicate aid delivery during disasters (quantifiable waste)
- Communities receiving no assistance (unfilled need)
- No transparent allocation tracking (accountability gap)

The platform provides:
- Verified request pipeline preventing fraudulent allocations
- Transparent matching preventing duplicates
- Delivery confirmation proving assistance reached communities
- Regional shortage visibility enabling targeted donor recruitment

**Synthetic demonstration results:**
- 18 of 24 requests fulfilled (75% rate)
- 1,240 estimated households receiving coordinated assistance
- 7 duplicate allocations prevented
- Average 8.4h from verification to allocation

### Technical Execution (25%)

- AWS Amplify Gen 3 with PostgreSQL, Auth and Data API
- Next.js 16 with TypeScript strict mode
- Row-level security on every database table
- Offline-first PWA with IndexedDB sync queue
- Automated unit tests with deterministic matching engine
- Production build verified
- Maplibre GL JS interactive map

### Communication Quality (25%)

- Public landing page explaining the problem clearly
- Guided demo tour for judges
- Transparent matching score explanations
- Architecture diagram (Mermaid)
- Complete documentation set

### Originality (25%)

- Purpose-built resource matching algorithm (not generic ML)
- Resource Gap Radar (distinctive feature name)
- Multilingual support (English, Sinhala, Tamil) for Sri Lanka context
- Offline-first design for disaster scenarios (low connectivity)
- Demo mode that fully works without backend connectivity

---

## Screenshots Required for Submission

Capture the following screens for submission evidence:

1. Landing page hero section
2. Demo mode role selector
3. Dashboard with KPI cards and charts
4. Matching engine with score breakdown
5. Resource Gap Radar map
6. Request list with priority indicators
7. Mobile responsive view (375px width)
8. Amplify CLI deployment output showing preview URL

---

## Demo Video Checklist

Before recording:
- [ ] Demo mode active (shows synthetic data banner)
- [ ] Coordinator role selected
- [ ] All pages load correctly
- [ ] Matching engine shows recommendations
- [ ] Map shows regional shortages
- [ ] Mobile view tested

---

## Known Issues for Judges

1. **Backend connection required for full features** — The demo page works with synthetic data without a backend. Full CRUD operations and real matching require the Amplify backend to be deployed and running.

2. **Backend may be asleep** — On the Amplify Basic plan, backends sleep after 5 minutes of inactivity. The first request after sleep may take 5-10 seconds to respond. This is expected behaviour, not a failure.

3. **Map tiles** — Uses OpenStreetMap tiles which require internet connectivity. The list view alternative works offline.

4. **Translations** — Sinhala and Tamil translations are basic and have not been professionally validated.
