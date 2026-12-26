# DESIGN.md — SovereignBridge AI
> Auto-detect rule for Google Antigravity / any AI agent: read this file before writing ANY UI code. This file overrides generic defaults in the master prompt (including its navy/cyan suggestion). If a design choice conflicts with this file, this file wins.

## 0. Identity in one line
Luxury editorial fintech, Apple-grade tactile liquid glass, human-crafted. Warm, dignified, calm — a legal-defense product for vulnerable people must feel trustworthy, never like a neon SaaS template.

## 1. Active skills (mandatory)
- `hallmark` — layout must look human-designed: asymmetric editorial rhythm, real hierarchy, no template grid-of-identical-cards.
- `unslop` — strip every AI-slop tell before delivery (see §10 checklist; run it on every route).
- `taste-skill` — restraint: one accent per screen, generous whitespace, typography does the work.
If a skill is unavailable, follow its rules as written in this file.

## 2. Themes (3 modes, user-switchable in header/dock, persisted)
### Mode 1 — Porcelain & Iridescent Liquid Glass (DEFAULT, light)
- Canvas: `#F5F4F0` warm porcelain alabaster, ambient radial blurs `rgba(232,214,195,.35)` peach + `rgba(204,224,200,.30)` sage.
- Surface/card: `#FFFFFF`, radius `28px`, border `1px solid rgba(17,17,17,.06)`, soft diffuse shadow `0 12px 40px rgba(17,17,17,.06)`.
- Liquid-glass hero: `linear-gradient(135deg, rgba(255,255,255,.82), rgba(240,238,232,.58), rgba(215,222,232,.45))`, `backdrop-filter: blur(24px)`, inner highlight `inset 0 1px 1px rgba(255,255,255,.9)`.
- Olive-chartreuse signature card: radial/mesh `#3D4F1B → #6C842D → #B7D54E` + SVG fractalNoise grain overlay `opacity:.08`.
- Terracotta-rose signature card: `#8C6849 → #B8867D` + same grain.
- Text: primary `#111111`, secondary `rgba(17,17,17,.62)`, muted `rgba(17,17,17,.42)`.
- Active pill / primary button: matte obsidian `#111111`, white text.
- Completion / live / verified: acid lime `#D9F93D` (check circles, active dots, sparkline bubble) — always with dark text/icon on top.
- Status: success emerald `#1F9D6B`, warning amber `#F59E0B`, danger coral-red `#EF4444`, info slate-blue `#5B7C99` (muted, never neon cyan).
### Mode 2 — Tactile Olive-Terracotta Grain Glass (warm)
- Full-bleed mesh `#4F5829 → #A87562` with grain; frosted tiles `rgba(255,255,255,.12)`, blur 20px, border `rgba(255,255,255,.18)`; white type; lime `#D9F93D` checks.
### Mode 3 — Obsidian Crimson Vault (dark, for /audit, /security, attorney vault)
- Canvas `#0A0A0B` + micro dot-grid; crimson ambient glow `rgba(155,42,54,.22)`; dark glass `#141416`; 3D stacked translucent folder cards; red/amber/emerald status dots; white active dock.
- Dark text: `#F5F4F0` primary, `rgba(245,244,240,.62)` secondary. Never pure `#000` cards on pure black.

## 3. Typography
- Display/headings: **Instrument Serif** (fallback Playfair Display) — editorial serif for hero, scores, route titles. Tight tracking `-0.02em`, line-height 1.05.
- UI/body: **Plus Jakarta Sans**; Bengali/Arabic-script UI: **Noto Sans Bengali** (+ system Arabic fallback). Body 15–16px, line-height 1.55.
- Data/scores/money/hashes: `font-variant-numeric: tabular-nums`, oversized metrics (40–64px serif or Jakarta 700).
- Scale: H1 40/44, H2 28/32, H3 20/24, label 11px uppercase tracking `.12em`, caption 12px.
- Sentence case everywhere. No ALL-CAPS headings except tiny labels. No gradient text.

## 4. Layout & spacing
- 12-col grid, max-width 1280px, page padding 24px desktop / 16px mobile; section gap 32–48px; card padding 20–28px. Whitespace is a feature — when in doubt, remove an element, don't shrink padding.
- App shell: slim top header (logo mark + SovereignBridge, role switcher, language selector, Cmd+K, SOS button) + left sidebar on desktop (collapses to bottom dock on mobile). Floating frosted pill dock for primary actions.
- **Evaluator Hub bar (persistent, every route):** sleek frosted pill bar, 10 routes — `/app /demo-user /demo-admin /admin /data /security /architecture /presentation /pitchdeck /audit` — small flag/label text, active route = obsidian pill (light) / white pill (dark). On mobile: horizontally scrollable, never wraps into a block, never covers content (reserve bottom safe-area padding).
- Mobile-first: every screen must be 100% comfortable at 390px — one column, thumb-reach actions, no horizontal overflow, tap targets ≥44px. Desktop is the enhancement, not the base.
- Bento composition: mix 1 large hero card + smaller satellites; never 6 identical cards in a row.

## 5. Components
- **Cards:** radius 28px (small 20px), hairline border, one shadow level only. Signature olive/terracotta cards max 1–2 per screen. Every card clickable → opens its real detail (modal/route); a dead card is a bug.
- **Buttons:** primary obsidian pill; secondary white/glass pill with hairline border; circular `↗` icon buttons for card actions. No gradient buttons, no glow shadows.
- **Tables (/data, /audit, rosters):** no boxy Shadcn look — row hairlines `rgba(17,17,17,.06)`, generous row height 56px, tabular-nums, status as small dot + text (not fat pill badges), sticky header, search + filter always working, JSON/CSV export real.
- **Status:** dot-matrix progress, segmented pastel range bars with triangle marker (readiness score, credit-style), milestone timeline grid with lime `✓` / muted `×`, clickable cells saved to state.
- **Modals/drawers:** liquid-glass sheet, radius 28px top, backdrop blur, slide-up 240ms; SOS = floating drawer reachable from every screen.
- **Charts:** thin lines, lime active bubble, pastel segments, no 3D, no rainbow series (max 3 series: olive, terracotta, slate).
- **Flags & people:** real flag images (flagcdn `w80/{iso}.png`) with ISO-badge fallback; real-looking avatar photos/initials in warm tones. Country/person discussed in AI chat gets a flag card under the answer ("This answer is about" + flag + name + Ask more / Set destination).
- **AI chat (main attraction):** mobile-first messenger, fullscreen mode, professional globe-and-route logo mark (no sparkle/shield slop icon), smooth message entrance, typing indicator, live voice talk + voice replies, answers grounded in documentation with cited sources, steps, local-language script; smart search tolerates Roman Bangla/misspellings and suggests near matches.
- **Forms (I-589/I-765/I-485/N-400/I-821/NIW):** step wizard, OCR auto-populate shown as filled fields with source tag, red-flag inline (amber triangle `!`), attorney sign-off state explicit. Never a wall of inputs.

## 6. Route-by-route (same system, different temperature)
- `/app` Porcelain; hero = readiness score + liquid-glass case pass; persona-shaped dashboard (Amira/Tariq selection changes widgets).
- `/demo-user` Porcelain, guided tour tooltips in glass sheets, checklist timeline.
- `/demo-admin` Porcelain→warm accents; roster table, approval queue, risk dots.
- `/admin` Clean porcelain, telemetry as dot-matrix + sparkline, sliders obsidian.
- `/data` Porcelain, schema graph in olive/slate lines, export buttons real.
- `/security` Obsidian Crimson Vault default; compliance matrix, integrity status lime.
- `/architecture` Porcelain with olive diagram nodes; multi-agent flow as editorial diagram, not neon boxes-and-arrows.
- `/presentation` + `/pitchdeck` Editorial serif slides, one idea per slide, signature card per section, speaker notes toggle.
- `/audit` Obsidian; hash stream in tabular mono-ish numerals, severity dots, search/filter/export working.

## 7. Motion
- 180–280ms ease-out; fade+rise 8px on cards; number count-up on scores; waveform for voice; page transitions crossfade. No bounce, no infinite floating blobs, no parallax nausea. Respect `prefers-reduced-motion`.

## 8. Content rules
- Realistic seeded data only (12 profiles, 10 cases, 18 jobs, 15 housing, 35+ audit logs, 8 approvals, 12 benefits) — no Lorem, no TODO, no "Coming Soon", no dead buttons.
- Every number labeled with source/as-of; AI answers cite documentation; legal content carries "not legal advice / attorney review" where appropriate.
- Bilingual EN/বাংলা toggle (+ ES/AR/UK/Dari selector) switches UI instantly.

## 9. Reference images
Put reference screenshots in `references/` beside this file and match their temperature: porcelain fintech glass, olive grain paid-amount card, credit-score segmented bar, stacked cards. References govern feel; tokens above govern exact values. (Owner: drop your reference images into `references/` before handing to the agent.)

## 10. DO NOT — anti-slop checklist (fail the build if any appear)
- ❌ Purple/blue SaaS gradients, rainbow gradients, neon glow, cyberpunk
- ❌ Generic Shadcn boxy tables/cards, identical card grids, cluttered dashboards
- ❌ Excessive pill badges, emoji as UI icons, sparkle/shield AI logo
- ❌ Gradient text, glassmorphism on everything, shadows on shadows
- ❌ Black default badges where a flag/photo belongs; broken/missing flags
- ❌ Dead buttons, fake search, placeholder data, login walls on the 10 routes
- ❌ Robotic copy ("Unlock the power of…", "Seamlessly leverage…")
- ❌ Desktop-only layout squeezed into mobile; horizontal overflow
- ✅ Instead: serif display + Jakarta, porcelain/olive/terracotta, hairlines, whitespace, real flags, working everything

## 11. Agent rules (short)
1. Read DESIGN.md + `references/` before coding; state theme/tokens you will use.
2. Build mobile-first; test every route at 390px and desktop; click every button.
3. No new colors/fonts outside §2–3 without updating this file first.
4. Run §10 checklist per route before declaring done; fix, don't explain away.
