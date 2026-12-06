# ReliefGrid — Cost Analysis

## AWS Amplify Basic (Free) Plan

ReliefGrid is designed to run within the AWS Amplify Basic plan free tier during the hackathon demonstration period.

| Resource | Free Tier Allowance | Estimated Usage | Cost |
|---|---|---|---|
| **Hosting** | | | |
| Storage | 5 GB/month | <100 MB | $0 |
| Bandwidth (CDN) | 15 GB/month | <1 GB (demo traffic) | $0 |
| Build minutes | 1,000 min/month | ~30 min | $0 |
| **Backend** | | | |
| Compute (BCU-hours) | 100 BCU-hr/month | ~10-20 BCU-hr (demo) | $0 |
| Database storage | 1 GB/month | <10 MB | $0 |
| Auth users | Included | <100 (demo) | $0 |
| **Total estimated during judging** | | | **$0** |

## Important Notes on Free Plan Behaviour

The Amplify Gen 3 Basic plan has two important behaviours:

1. **Backend sleep**: The backend goes to sleep after **5 minutes of inactivity**. The next request wakes it in seconds. This is expected and not a failure.

2. **Backend pause**: After **7 days of zero usage**, the backend is paused and does not wake automatically. Resume with:
   ```bash
   aws amplifygen3 backend resume
   ```

**Maintenance checklist during judging period:**
- [ ] Check backend status every 5-6 days: `aws amplifygen3 app get --app reliefgrid`
- [ ] Resume backend if paused before any demonstrations
- [ ] Keep overages disabled: verify in Amplify console

## Paid Plan Estimates (for reference)

If ReliefGrid were deployed for real-world use:

| Scenario | Monthly Cost Estimate |
|---|---|
| Small NGO (100 users, 1,000 requests/month) | ~$5-15/month |
| Regional coordinator hub (500 users, 10,000 requests/month) | ~$30-80/month |
| Country-level deployment (5,000 users) | ~$150-400/month |

*These are rough estimates based on Amplify Gen 3 pricing. See [aws.amazon.com/amplify/pricing](https://aws.amazon.com/amplify/pricing/) for current rates.*

## Third-Party Services

| Service | Usage | Cost |
|---|---|---|
| OpenStreetMap tiles | Map display | Free (attribution required, usage policy applies) |
| GitHub | Source code hosting | Free (public repository) |

## Cost Controls

- Backend overages are disabled by default on the Basic plan
- No paid AI/ML APIs are used in the core matching algorithm
- No paid email services — Amplify's shared no-reply sender is used for auth emails
- No paid monitoring services — Amplify's built-in logs are sufficient for the demo period
