# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, work pressure, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Ten journeys, all implemented at `/wisdom/[slug]`: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, Work & Pressure, **Self-Control (newly requested, in progress via the shared topic-entry pattern)**.
- Self-Control targets struggles with mind/sense control, digital distraction, procrastination, impulsivity, attachment to enjoyment, and inconsistent spiritual routine; frames self-control as positively engaging the mind and senses in Krishna's service, not willpower or suppression.

## Brand personality & voice

- Warm, empathetic, non-judgmental; accessible to readers new to the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help, productivity, or habit-hacking advice (Karma Yoga ≠ productivity technique; self-control ≠ suppression or self-punishment).
- Clearly distinguish original scripture from LifeManual's explanations and applications; explain Sanskrit terms in beginner-friendly language.
- Self-Control voice: the mind can be friend or enemy (6.5–6); attachment fades via a higher taste (2.59), not bare restraint; desire follows a contemplation → attachment → anger → loss-of-discrimination ladder (2.62–63); no promises of instant removal of compulsive behaviours or addictions; progress over perfection.

## Visual design & UX direction

- Warm ivory, brown, gold palette; match completed journeys' typography, spacing, layout, responsive behavior.
- Homepage tiles link to journeys at `/wisdom/[slug]`.
- Verses display inline with the existing full-verse overlay ("Read Full Verse" panel with close control) — no duplicate readers or new popups; panels auto-scroll into view.
- Reflection: one question at a time, "Question N of N" counter, progress dots, Previous/Next buttons, gentle placeholders; signed-in users save to journal, signed-out visitors get a friendly sign-in hint; accessible section label for screen readers.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind; React hooks. No extra UI packages (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` renders any topic via slug lookup from `wisdomTopics.ts` — new journeys need only data entries (hyphenated slugs need quoted keys).
- Data files: `src/data/gitaVerses.ts`, `src/data/wisdomTopics.ts`, `src/data/homepageData.ts`.
- Self-Control plan: teaching outline of five points mapped to the user's four ideas — 6.5 (mind as friend/enemy), 2.62 + 2.63 (cycle of desire, both added for the complete ladder), 2.59 (higher taste), 6.35 (practice & detachment, already present), 6.17 (regulated habits, already present). Verses 2.58, 3.42, 6.26 deliberately omitted to avoid overcrowding. New verses 6.5, 2.59, 2.62, 2.63 must be verified against asitis.com / Bhagavad-gita As It Is before inclusion; fallback to already-present verses if unverifiable.
- Homepage Self-Control tile currently still points to the scripture reader and must be repointed to `/wisdom/self-control` in `homepageData.ts`.
- gitaVerses.ts holds 30 verses as of the Work & Pressure journey; Self-Control adds 4 more (6.5, 2.59, 2.62, 2.63) if verified.
- Purpose journey used verses 2.13, 2.20, 15.7, 3.30, 18.46, 18.65, 18.66; Work & Pressure used 2.47, 2.48, 3.30, 6.17.
- Go Deeper links use existing routes only: `/mindfulness`, `/stepin`, `/meditation`, all-journeys listing (`/#what-are-you-facing`) — no dedicated resources exist for maha-mantra, three modes, or topic-specific mind/senses material, so no such links may be fabricated.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content; practices may reference chanting Krishna's name without quoting unverified mantra text.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is; build must otherwise pass.
- All 37 existing verse references across nine journeys resolve; production build passes.

## Open questions & assumptions

- Self-Control journey: implementation pending — files changed, verification of the four new verses, and tests not yet performed.
- Browser testing not performed in prior sessions; live-site verification pending for prior journeys (tiles, verse overlays, reflection dots, mobile/desktop layouts) and will apply to Self-Control likewise.
- Verse selections for Wisdom sections are flexible ("most relevant rather than overcrowding").
- All verse translations assumed consistent with existing project sources.