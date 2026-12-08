# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, grief, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Eleven journeys implemented at `/wisdom/[slug]` (Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, Work & Pressure, Self-Control, **Grief & Loss** — built and complete).

## Brand personality & voice

- Warm, empathetic, non-judgmental; accessible to readers new to the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help.
- Clearly distinguish original scripture from LifeManual explanations; explain Sanskrit terms in beginner-friendly language.
- Grief voice: the Gita opens with genuine human suffering (Arjuna's distress); impermanence teachings never dismiss the pain of separation; chanting referenced as an option without quoting unverified mantra text; no promises of healing timelines; never suggest suppressing emotions or speculate about a deceased person's karma/destination.

## Visual design & UX direction

- Warm ivory, brown, gold palette; match completed journeys' typography, spacing, layout, responsive behavior.
- Homepage tiles link to journeys at `/wisdom/[slug]`.
- Verses display inline with the existing full-verse overlay ("Read Full Verse" panel with close control) — no duplicate readers or new popups; panels auto-scroll into view.
- Reflection: one question at a time, counter, progress dots, Previous/Next buttons, gentle placeholders; signed-in users save to journal, signed-out visitors get a sign-in hint; accessible section label.
- Grief reflections framed as invitations, all optional — never presume readiness to revisit painful memories.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind; React hooks. No extra UI packages (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` renders any topic via slug lookup from `wisdomTopics.ts` — new journeys need only data entries (hyphenated slugs need quoted keys).
- Data files: `src/data/gitaVerses.ts`, `src/data/wisdomTopics.ts`, `src/data/homepageData.ts`.
- Grief & Loss implemented as planned: added verses 1.29, 2.11, 2.22 (all verified); reused 2.13, 2.14, 2.20, 5.29, 15.7; verses 1.28, 1.30, 2.27 omitted to avoid overcrowding. Verses file now holds 37 verses.
- Homepage Grief & Loss tile repointed to `/wisdom/grief-loss` in `homepageData.ts` (done).
- Reflect uses the user's seven questions verbatim; Practice is "Finding spiritual shelter in times of loss" with seven steps softened with "if you feel ready"; maha-mantra referenced only as an option without quoting text (consistent with Loneliness journey).
- Go Deeper links use existing routes only: `/mindfulness`, `/stepin`, `/meditation`, all-journeys listing (`/#what-are-you-facing`). No pages exist for Arjuna's dilemma, atma, reincarnation, maha-mantra, three modes, or topic-specific material — no such links may be fabricated.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content; all verse texts verified against asitis.com / Bhagavad-gita As It Is.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is; build must otherwise pass.
- Grief & Loss build verified passing; all 48 verse references across eleven journeys resolve; no duplicates in verse data.

## Open questions & assumptions

- Browser testing not performed; live-site verification pending: Grief & Loss tile opens the journey, verse overlays expand/close, seven reflection dots navigate correctly, mobile/desktop layouts.
- Verse selections for Wisdom sections are flexible ("most relevant rather than overcrowding").
- All verse translations assumed consistent with existing project sources.