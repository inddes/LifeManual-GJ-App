# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, grief, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Twelve journeys implemented at `/wisdom/[slug]`: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, Work & Pressure, Self-Control, Grief & Loss, and Spiritual Growth — all complete; every homepage life-situation tile routes to its journey.

## Brand personality & voice

- Warm, empathetic, non-judgmental; accessible to readers new to the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help.
- Clearly distinguish original scripture from LifeManual explanations; explain Sanskrit terms in beginner-friendly language.
- Grief voice: impermanence teachings never dismiss pain of separation; no healing-timeline promises, no suppression, no speculation about the deceased's karma/destination.
- Chanting referenced as an option without quoting the maha-mantra text anywhere.

## Visual design & UX direction

- Warm ivory, brown, gold palette; consistent typography, spacing, layout and responsive behavior across journeys.
- Verses display inline with existing "Read Full Verse" overlay panel; no duplicate readers/popups; panels auto-scroll into view.
- Reflection: one question at a time, counter, progress dots, Previous/Next, gentle placeholders; signed-in users save to journal, visitors get a sign-in hint.
- Practice uses the shared 15-minute timer section; journey-specific practices fitted into that standard layout.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind; React hooks; no extra UI packages (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` renders topics via slug lookup from `wisdomTopics.ts`; new journeys need only data entries (hyphenated slugs need quoted keys). Data files: `src/data/gitaVerses.ts`, `wisdomTopics.ts`, `homepageData.ts`.
- Verse file holds 40 verified verses (asitis.com / Bhagavad-gita As It Is); never invent Sanskrit, translations, quotes, or verse references.
- Go Deeper links use existing routes only (`/mindfulness`, `/stepin`, `/meditation`, scripture reader, journeys listing) — never fabricate pages that don't exist.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer/components, or unrelated routes.
- Known pre-existing TS errors: ChatWidget (CDN import), Contact, SoulRejuvenation (unused imports); build otherwise passes and must keep passing.

## Open questions & assumptions

- Browser testing not performed; live-site verification pending for Spiritual Growth (tile routing, practice timer, verse panels, reflection dots, responsive layouts).
- Manual dashboard checks pending: Vapi (spend limits, domain restrictions, transient assistants/session tokens, phone features), Supabase (legacy functions' cloud state, secrets, settings exposure), Hostinger n8n (subscription/workflow alive? restorable with zero rebuild?).
- Cannot verify: live abuse behavior (deliberately untested), Vapi billing posture, whether the n8n RAG workflow was ever deleted.
- Next step offered but not approved: build mode to disable legacy OpenAI services and add master control switches.