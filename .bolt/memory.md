# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, grief, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Twelve journeys implemented at `/wisdom/[slug]`: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, Work & Pressure, Self-Control, Grief & Loss, and **Spiritual Growth** — all complete; every homepage life-situation tile now routes to its journey (none point to the scripture reader).

## Brand personality & voice

- Warm, empathetic, non-judgmental; accessible to readers new to the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help or mindfulness.
- Clearly distinguish original scripture from LifeManual explanations; explain Sanskrit terms in beginner-friendly language.
- Grief voice: impermanence teachings never dismiss the pain of separation; no healing-timeline promises, no suppression of emotions, no speculation about a deceased person's karma/destination.
- Chanting referenced as an option without quoting the maha-mantra text anywhere (confirmed: mantra text does not exist in project code or database).

## Visual design & UX direction

- Warm ivory, brown, gold palette; match existing journeys' typography, spacing, layout, responsive behavior.
- Verses display inline with the existing full-verse overlay ("Read Full Verse" panel with close control) — no duplicate readers or new popups; panels auto-scroll into view.
- Reflection: one question at a time, counter, progress dots, Previous/Next buttons, gentle placeholders; signed-in users save to journal, signed-out visitors get a sign-in hint.
- Reflection questions framed as invitations, all optional — never presume readiness to revisit painful memories.
- Practice uses the shared section with a 15-minute timer; Spiritual Growth's four-phase practice was fitted into that standard layout rather than altering the shared component.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind; React hooks. No extra UI packages (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` renders any topic via slug lookup from `wisdomTopics.ts` — new journeys need only data entries (hyphenated slugs need quoted keys).
- Data files: `src/data/gitaVerses.ts`, `src/data/wisdomTopics.ts`, `src/data/homepageData.ts`.
- Verse file now holds 40 verses, no duplicates. Spiritual Growth added verified 4.34, 4.39, 9.26; reused 9.27, 10.10, 18.65 (18.66 in reader only); omitted 6.47, 9.14, 18.55 and the 12.8–12 range to keep focus.
- Go Deeper links use existing routes only (`/mindfulness`, `/stepin`, `/meditation`, scripture reader, all-journeys listing). No pages exist for Arjuna's dilemma, atma, reincarnation, maha-mantra, nine devotional processes, Prabhupada's teachings, or topic-specific material — never fabricate such links.
- Never invent Sanskrit, translations, quotations, or verse references — all verses verified against asitis.com / Bhagavad-gita As It Is.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, shared components, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is; build must otherwise pass.
- Build verified passing; 53 verse references across twelve journeys all resolve; all homepage tiles route correctly.

## Open questions & assumptions

- Browser testing not performed; live-site verification pending for Spiritual Growth: tile opens the journey, 15-minute practice timer runs and shows the closing intention, verse panels expand/close, eight reflection dots navigate, mobile/desktop layouts.
- Verse selections for Wisdom sections are flexible ("most relevant rather than overcrowding").
- All verse translations assumed consistent with existing project sources.