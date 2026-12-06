# ReliefGrid — Demonstration Video Script

**Target duration:** 2 minutes 45 seconds  
**Recommended recording tool:** Screen recording with voiceover

---

## Shot List and Narration

---

### 00:00 – 00:20 | THE PROBLEM

**Screen:** Still image or simple animation of a disaster scene (optional); or simply the ReliefGrid landing page scrolled to the problem section.

**Narration:**
> "During floods and natural disasters, aid is often distributed inefficiently. Some communities receive the same supplies from multiple organisations — while others receive nothing. The problem isn't a shortage of generosity. It's a lack of coordination."

**On-screen text:** "The coordination problem in disaster relief"

---

### 00:20 – 00:40 | INTRODUCING RELIEFGRID

**Screen:** Scroll the landing page — hero section, tagline, how-it-works section.

**Narration:**
> "ReliefGrid is an intelligent community relief coordination platform. It connects community representatives, donors, volunteers and coordinators — with transparent resource matching, delivery tracking and real-time impact measurement."

**On-screen text:** "Connecting community needs with available resources"

---

### 00:40 – 01:10 | CREATING A REQUEST AND DONATION

**Screen:** Switch to demo mode as Community Rep. Show the Requests page. Click "New Request" and fill in the form quickly (can be sped up). Show the submitted request with status badge.

**Narration:**
> "A community representative submits a resource request — specifying the type of resource, quantity and household count. The request enters a verification workflow."

**Screen:** Switch to Coordinator view. Show the request with "Submitted" status. Click Verify (or show it changing to Verified).

**Narration:**
> "A trained coordinator verifies the request. Only verified requests can receive allocations — this prevents fraudulent or duplicate entries."

**On-screen text:** "Verification required before allocation"

**Screen:** Switch to Donor view. Show Donations page, click "New Donation", fill in form quickly.

---

### 01:10 – 01:40 | INTELLIGENT MATCHING

**Screen:** Navigate to the Matching page. Show the list of recommendations with score badges.

**Narration:**
> "The matching engine scores each potential donation-request pair using five weighted factors: urgency, resource coverage, geographic proximity, waiting time and delivery feasibility."

**Screen:** Click on a recommendation to show the detail panel with score breakdown and plain-language explanation.

**Narration:**
> "Every recommendation includes a full explanation. This is not a black box — coordinators understand exactly why each match was suggested."

**Screen:** Click "Approve Allocation".

**Narration:**
> "The coordinator approves the allocation. No inventory is reserved until a coordinator confirms — preventing duplicate allocations at the database level."

**On-screen text:** "Transparent scoring. Human approval required."

---

### 01:40 – 02:05 | RESOURCE GAP RADAR

**Screen:** Navigate to the Map / Resource Gap Radar page. Show the map with coloured markers.

**Narration:**
> "The Resource Gap Radar shows regional shortages in real time. Each marker represents a district with an outstanding need. Coordinators and donors can see at a glance where resources are urgently required."

**Screen:** Click a marker to show the popup. Toggle to list view to show the accessible alternative.

**Narration:**
> "Actionable suggestions tell donors and coordinators exactly where to focus. 'Kalutara district has 600 outstanding water bottles with no compatible donation' — this is the kind of visibility that prevents communities from being overlooked."

**On-screen text:** "DEMO DATA — Synthetic for demonstration"

---

### 02:05 – 02:25 | DELIVERY AND IMPACT

**Screen:** Navigate to Volunteers page (or show delivery status on a request). Show delivery status progression. Show the Dashboard impact metrics.

**Narration:**
> "Volunteers confirm pickup and delivery. The impact dashboard updates in real time — showing households assisted, delivery completion rates and outstanding shortages. These metrics are calculated from the actual allocation and delivery data, not estimates."

**Screen:** Show the offline indicator briefly, then the demo PWA install prompt.

**Narration:**
> "ReliefGrid works offline too. In low-connectivity environments, community representatives save drafts locally. They sync automatically when connectivity returns."

---

### 02:25 – 02:45 | AWS AMPLIFY AND CLOSING

**Screen:** Show the architecture diagram or the Amplify console (blurred/generic). Return to the landing page.

**Narration:**
> "ReliefGrid is built on AWS Amplify Gen 3 — with managed PostgreSQL, Better Auth, a PostgREST-compatible Data API and Next.js 16 hosting. The free tier covers the entire demonstration deployment. A single CLI command deploys the full stack."

> "With ReliefGrid, every resource has a verified destination. Every delivery has a confirmed receipt. And every community shortage is visible."

**On-screen text:** "reliefgrid — #social-good — AWS Amplify Hackathon 2026/27"

**Narration:**
> "Thank you."

---

## Production Notes

- Keep the demo in demo mode (amber banner visible) throughout
- Use the Coordinator role for most of the demonstration
- Increase browser font size to 125% for readability on smaller screens
- Record at 1920×1080 minimum
- Avoid showing any real personal information
- Synthetic data banner should be visible in every screen recording
- Total runtime should not exceed 2:45

---

## Transition Suggestions

| Transition | Style |
|---|---|
| Problem → Introduction | Fade |
| Introduction → Request | Cut |
| Request → Matching | Slide right |
| Matching → Map | Fade |
| Map → Impact | Cut |
| Impact → Architecture | Fade to diagram |
| Architecture → Closing | Fade out |
