# Affiliate Stats Dashboard

Consolidated view of every casino brand on luggo25.com. Shows clicks / signups /
FTDs / est. revenue over 24h, 7d and 30d windows, plus trend charts and a
per-brand table with inline status / CPA / position controls.

- Dashboard: `/admin/affiliate-stats`
- Entry form: `/admin/affiliate-stats/entry`
- API: `/api/affiliate-stats` (GET / POST / PATCH / DELETE)
- Data file: `data/affiliate-stats.json` (git-tracked)
- Brand source: `data/casinos.json` (read-only here)

## Access

The dashboard lives inside `/admin/*`, which inherits whatever auth gating the
rest of the admin area uses. Today that's the same convention as `/admin`,
`/admin/casinos`, `/admin/campaigns` — no additional gate was added for this
page. If / when admin auth is tightened (Supabase session check, middleware
redirect, etc.), the stats pages inherit it automatically.

## Data model

`data/affiliate-stats.json`:

```json
{
  "cpa_default_eur": 150,
  "casino_meta": {
    "<casino_id>": {
      "position_label": "#1 main",
      "status": "active | paused | hidden",
      "cpa_eur": 200,
      "priority": true
    }
  },
  "entries": [
    {
      "id": "stakeprix-20261213120000-abc12",
      "casino_id": "stakeprix",
      "period_start": "2026-12-13",
      "period_end": "2026-12-13",
      "clicks": 180,
      "signups": 16,
      "ftds": 5,
      "logged_at": "2026-12-13T12:00:00Z",
      "note": "optional",
      "mock": false
    }
  ],
  "last_updated_at": "2026-12-13T12:00:00Z"
}
```

- **Entries are additive.** Windows are built by filtering `period_end` against
  the current date (24h = today only, 7d = last 7 days inclusive, 30d = 30 days
  inclusive). Entering a weekly total once is fine — the window logic
  categorises it once, never double-counts.
- **CPA resolution:** `casino_meta[id].cpa_eur` wins, otherwise the top-level
  `cpa_default_eur` applies. Revenue = `ftds × cpa`.
- **Mock entries** have `mock: true`. UI surfaces a yellow badge on any brand
  with mock data and a global banner on the dashboard header. Ship cleans this
  up by removing mock entries from the JSON file.

## How to add a new brand

Brands are sourced from `data/casinos.json`. The dashboard automatically picks
up every row where `active: true`. To enable a new brand:

1. Add the casino to `data/casinos.json` via the existing "New casino" admin
   page or by direct JSON edit.
2. Open `/admin/affiliate-stats`. The new brand appears in the table with
   status `active` and the default CPA.
3. Click the position-label field in the table to label it (e.g. `#3 main`),
   set the CPA, pin as priority if relevant. Edits save on blur.

No code change required.

## How to log stats

1. Open `/admin/affiliate-stats/entry` (or click "Log stats" from the
   dashboard, or the "log stats →" link on any brand row).
2. Pick brand → pick period (default = today, single-day). Paste clicks /
   signups / FTDs. Optional note (e.g. the source dashboard + screenshot name).
3. Save. The dashboard refreshes immediately. The side panel shows the last 8
   entries for the brand; use "del" to drop a bad entry.

Validation rules:

- `signups ≤ clicks`
- `ftds ≤ signups`
- `period_end ≥ period_start`
- all three count fields non-negative integers.

## Charts

- **Line chart** — FTDs per day for the top-5 brands (by 30d FTDs), 30-day
  window. One series per brand.
- **Donut** — share-of-clicks (30d) across every reporting brand.
- **Bar chart** — 30d FTDs per brand with revenue sidecar.

All charts are hand-rolled SVG — zero chart-library dependency, zero extra
bundle weight. Decision rationale: rechart / chart.js would add 30-150 kB
gzipped for three charts that are mostly rectangles and polylines; not worth
it. If we grow into richer interactivity (tooltips, brush-select, export CSV
etc) `recharts` is the drop-in.

## What's mocked vs real

Fresh install ships with 10 brands × 30 days = **300 seed entries** flagged
`mock: true` so the dashboard renders meaningfully for demo / screenshots. Any
UI card with mocked data shows:

- Yellow "MOCK" badge on brand row
- Yellow banner above the KPI grid

**Clean-slate for production:** delete all entries where `mock: true` from
`data/affiliate-stats.json`. The `casino_meta` block is operator-configured,
not mock — leave it.

Quick clean-slate command (manual, run from repo root):

```bash
node -e "const f='data/affiliate-stats.json';const d=require('./'+f);d.entries=d.entries.filter(e=>!e.mock);d.last_updated_at=null;require('fs').writeFileSync(f,JSON.stringify(d,null,2));console.log('cleaned');"
```

## Roadmap for real-data wiring

The affiliate reality: no unified API — each program (Income Access, MyAffiliates,
NetRefer, Smartico, custom in-house) has its own dashboard, format and export
cadence. Options we rejected / defer:

- **B. Scraping each affiliate dashboard.** Brittle, each dashboard rotates
  anti-bot, requires one scraper per program plus credential rotation. Not
  worth it for day-1. Reconsider only if we hit 20+ brands and manual entry
  becomes a bottleneck.
- **C. Webhook / PostBack from affiliate programs.** Several programs (Income
  Access, MyAffiliates, NetRefer, Smartico) will push server-side postbacks on
  click / registration / FTD. Requires configuration per program:
  - a public endpoint on luggo25.com API (e.g.
    `/api/affiliate-stats/postback/[program]`)
  - signed secret / token validation per program
  - mapping program tracker-id → our `casino_id`
  - idempotency key on the event id to avoid double-count
  - fall-through to a dead-letter log for unknown mappings

  **What Mammon would need to build next:**
  1. `app/api/affiliate-stats/postback/[program]/route.ts` — POST handler per
     program family, plus a shared signature verifier in `lib/postback-auth.ts`.
  2. Env vars for each program secret (one per brand we wire up).
  3. A `postback_log` table (Supabase) — Zeus owns the JSON view, Mammon owns
     persistent event storage once we move beyond file-backed.
  4. Admin UI: toggle per-brand "integration source" between `manual` and
     `postback`. When `postback`, the manual-entry form is read-only for that
     brand and shows event counts flowing in.

- **D. Export-paste CSV import.** Lower-friction than scraping. A per-program
  CSV mapper (header name → field) is a small lift and would cut manual-entry
  time by ~80% for high-cadence brands (StakePrix, Celsius). Candidate next
  iteration before full postback plumbing.

## File inventory

Added by this task:

- `data/affiliate-stats.ts` — shared TS types
- `data/affiliate-stats.json` — seed JSON (mock data)
- `lib/affiliate-stats.ts` — server helpers (read / write / aggregate)
- `app/api/affiliate-stats/route.ts` — GET / POST / PATCH / DELETE
- `app/admin/affiliate-stats/page.tsx` — dashboard
- `app/admin/affiliate-stats/entry/page.tsx` — manual-entry form
- `components/admin/AffiliateStats/KpiHeader.tsx`
- `components/admin/AffiliateStats/BrandTable.tsx`
- `components/admin/AffiliateStats/Charts.tsx`
- `components/admin/AffiliateStats/EntryForm.tsx`
- `components/admin/AffiliateStats/format.ts`
- `docs/affiliate-stats-dashboard.md` (this file)

Modified:

- `app/admin/layout.tsx` — added sidebar link
- `app/admin/page.tsx` — added dashboard tile

No deletions. No changes to `data/casinos.json`, no changes under
`app/sv/krypto-casino/` or `app/sv/bitcoin-casino/`.
