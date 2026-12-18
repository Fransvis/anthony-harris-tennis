# Anthony Harris Tennis Academy — website redesign

A free, fast rebuild of [anthonyharristennisacademy.com](https://www.anthonyharristennisacademy.com).
Built to put the MATCH Development Foundation front and center — its real audience is donors and
sponsors, not just people renting courts.

- **Astro + Tailwind CSS v4** — fully static, no server
- **Decap CMS** at `/admin` — family/staff post news and player profiles without code
- **Netlify** — free hosting, free contact form (100 submissions/mo), free CMS auth via Identity

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
```

## Edit content

- News posts & player profiles: `src/content/` (Markdown) or via `/admin` once deployed
- Contact details, prices, campaign, costs, registration numbers: `src/data/site.ts`
- What content is still needed from the family: `CONTENT.md`

## Deploy

Connect the repo on Netlify (build: `npm run build`, publish: `dist` — `netlify.toml` included).
For the CMS, enable **Identity → Git Gateway** and invite editors.

## Stack decisions

- Contact form uses Netlify Forms (`data-netlify="true"`) — no backend, no keys
- Donations link out (SnapScan/GivenGain placeholder) — no payment processing to maintain
- Images live in `public/images/site/` (optimized); originals in `assets/` (not shipped)
