# AHTA Operations Platform — cost estimate

**Scope**: internal tool for ~10 staff managing 27 kids — schedules, events, and a
light CRM for donors/sponsors/enquiries. Low traffic, low data volume.
Separate from the public website (which stays free on Netlify).

## Stack

- **Go** API service — schedules, attendance, contacts, events
- **React** staff app — hosted on the existing Netlify/Vercel free tier
- **Managed Postgres** — no VPS, no OS to patch; everything deploys by git push
- Public site optionally pulls upcoming events from the API at build time

## Recommended setup

| Component | Choice | Monthly cost |
|---|---|---|
| React frontend | Netlify/Vercel free tier | **R0** |
| Go API | **Cloud Run** (scale-to-zero, 2M req/mo free) | **R0–50** |
| Postgres | **Neon** free tier (0.5GB, scale-to-zero) | **R0** |
| Email/notifications | Brevo 300/day free / Resend 3k free | **R0** |
| WhatsApp | Click-to-chat links | **R0** |
| Auth | JWT in the Go service (or Supabase Auth) | **R0** |
| Uptime monitor | UptimeRobot free | **R0** |
| **Total** | | **~R0–50/mo** |

## Always-warm options (no cold starts)

| Option | Monthly |
|---|---|
| **Railway** — API + Postgres, one project | **~$5–8 (R100–160)** ← recommended |
| Render web service | ~$7 (~R135) |
| Fly.io 256MB always-on VM | ~$3 (~R60) |
| Cloud Run `min-instances=1` | ~$15 (~R280) |

Hybrid lean option: Neon free DB + Fly.io always-on API ≈ **R60/mo**, warm.

## Gotchas worth knowing

- **Supabase free tier pauses after ~1 week of inactivity** — for a low-use staff
  tool that's an annoying gotcha (someone must unpause it from the dashboard).
  Neon doesn't do this. If we want Supabase's free auth/admin UI anyway, be
  aware. Paid Supabase Pro is $25/mo — unnecessary.
- **Cold starts** — scale-to-zero services sleep when idle; first request after a
  quiet spell takes a few seconds. Solved entirely by the always-warm options
  above for under R200/mo. (The React frontend is static — always instant.)
- **Region**: pick EU (closest to SA, also helps POPIA hygiene).

## The honest part

**Infrastructure is the cheap line item — maintenance isn't.** The real monthly
cost of an internal tool is:

- Security updates and dependency bumps
- Backup *restore tests* (a backup you never test isn't a backup)
- Someone on call when a login breaks or a schedule won't save
- **POPIA**: kids' personal data means real obligations — minimal data collection,
  access control, a retention policy

A fair commercial rate for that is a **small monthly retainer** — that's where a
"couple hundred" becomes R1,500–3,000/mo all-in if professionally maintained.
Done as ongoing support/love, infra-only is ~R200/mo max.

## Pitch framing for the owner

- Public website: **R0/mo forever** (Netlify free tier), live now
- Ops platform: **~R0–200/mo** real running cost; no per-user licensing, no SaaS lock-in
- Compare: equivalent SaaS tools (CRM + scheduling + donor management) run
  **$50–200/mo** and never quite fit
- Start with schedules + events first (the daily pain), add CRM after it's proving useful
