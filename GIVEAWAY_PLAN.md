# LUGGO25 GIVEAWAY CLUB — Implementation Plan

## Existing Stack (inspected)
- Next.js 15 + React 19 + TypeScript
- Supabase (auth: Discord/Google/Twitch OAuth)
- Tailwind CSS (black+gold design: bg-primary #090A0C, gold #C5A46D)
- Admin section exists at /admin
- Vercel deployment

## Supabase Schema

### giveaways
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| title | TEXT NOT NULL | |
| slug | TEXT UNIQUE | URL-safe |
| description | TEXT | Rich description |
| prize_description | TEXT NOT NULL | "€500 Cash" etc |
| prize_value | DECIMAL | For analytics |
| prize_image_url | TEXT | |
| type | TEXT | daily/weekly/monthly |
| starts_at | TIMESTAMPTZ | |
| ends_at | TIMESTAMPTZ | |
| drawn_at | TIMESTAMPTZ | When draw happened |
| max_entries_per_user | INT DEFAULT 1 | |
| sponsor_name | TEXT | Casino brand |
| sponsor_logo_url | TEXT | |
| sponsor_link | TEXT | Affiliate link |
| status | TEXT DEFAULT 'draft' | draft/active/drawing/completed |
| created_at | TIMESTAMPTZ DEFAULT now() | |

### giveaway_entries
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| giveaway_id | UUID FK→giveaways | |
| user_id | UUID FK→auth.users | |
| entry_source | TEXT NOT NULL | free/promo_code/campaign_activity |
| entry_count | INT DEFAULT 1 | Bonus entries |
| created_at | TIMESTAMPTZ DEFAULT now() | |
| UNIQUE | (giveaway_id, user_id, entry_source) | No double-entry per source |

### giveaway_winners
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| giveaway_id | UUID FK→giveaways | |
| user_id | UUID FK→auth.users | |
| entry_id | UUID FK→giveaway_entries | Which entry won |
| drawn_at | TIMESTAMPTZ DEFAULT now() | |
| announced | BOOLEAN DEFAULT false | |
| draw_seed | TEXT | Auditable randomness proof |

### giveaway_entry_rules
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| giveaway_id | UUID FK→giveaways | |
| rule_type | TEXT | free/promo_code/min_wager/min_deposits |
| rule_value | JSONB | Config per rule type |
| extra_entries | INT DEFAULT 1 | Bonus entries for this rule |
| description | TEXT | Human-readable rule |

## Page Structure

| Route | Description |
|-------|-------------|
| `/giveaway` | All active giveaways grid |
| `/giveaway/[slug]` | Single giveaway detail + enter |
| `/giveaway/history` | Completed giveaways + winners |
| `/admin/giveaways` | Admin CRUD + schedule |
| `/admin/giveaways/[id]` | Edit + draw winner |

## Components

- `GiveawayCard` — premium card with countdown, prize, sponsor logo
- `GiveawayDetail` — full page: rules, entries count, countdown, enter button
- `EntryButton` — Discord auth → free entry (always available)
- `BonusEntrySection` — additional entries from activity (clearly separated)
- `WinnerAnnouncement` — winner display with confetti
- `CountdownTimer` — live countdown to draw
- `DrawHistory` — past giveaways with winners
- `AdminGiveawayForm` — create/edit/schedule giveaways

## Design
- Black + gold luxury theme (matches existing Tailwind config)
- Premium cards with glassmorphism
- Countdown timers with gold accents
- Prize displays with spotlight effects

## Entry System Rules
- Every giveaway has a FREE entry (mandatory)
- Campaign-activity entries separate from free (entry_source enum)
- Configurable limits per giveaway via entry_rules
- Auditable draw: seed stored, reproducible selection
- No deposit required for free entry

