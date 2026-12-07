# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, work pressure, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Nine journeys, all implemented at `/wisdom/[slug]`: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, Work & Pressure.
- Work & Pressure targets employees, business owners, students, parents; emphasizes fulfilling responsibilities while developing spiritual consciousness, not escaping them.

## Brand personality & voice

- Warm, empathetic, non-judgmental; accessible to readers new to the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help (Karma Yoga ≠ productivity technique).
- Clearly distinguish original scripture from LifeManual's explanations and applications; explain Sanskrit terms in beginner-friendly language.
- Purpose voice: dharma as duty aligned with spiritual nature, not career-finding.
- Loneliness voice: distinguishes solitude from loneliness; spiritual connection complements human companionship.
- Work & Pressure voice: detachment ≠ carelessness; never imply teachings endorse accepting exploitation, unsafe conditions, or unreasonable demands; no promises of stress elimination or guaranteed success; success redefined beyond salary, status, recognition.

## Visual design & UX direction

- Warm ivory, brown, gold palette; match completed journeys' typography, spacing, layout, responsive behavior.
- Homepage tiles link to journeys at `/wisdom/[slug]`.
- Verses display inline with the existing full-verse overlay ("Read Full Verse" panel with close control) — no duplicate readers or new popups; panels auto-scroll into view.
- Reflection: one question at a time, "Question N of N" counter, progress dots, Previous/Next buttons, gentle placeholders; signed-in users save to journal, signed-out visitors get a friendly sign-in hint; accessible section label for screen readers.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind; React hooks. No extra UI packages (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` renders any topic via slug lookup from `wisdomTopics.ts` — new journeys need only data entries.
- Data files: `src/data/gitaVerses.ts`, `src/data/wisdomTopics.ts`, `src/data/homepageData.ts`.
- Work & Pressure journey **implemented and complete**: verse 6.17 verified (Sanskrit/transliteration/Prabhupada translation against asitis.com / Bhagavad-gita As It Is) and added; `gitaVerses.ts` now holds 30 verses, no duplicates. Teachings map to verses 2.47, 2.48, 3.30, 6.17, 18.46; 3.9/3.19 intentionally omitted to avoid overcrowding. Six reflection questions and six practice steps ("Transform your working day", 120 seconds). Homepage tile repointed from `/mindfulness` to `/wisdom/work-pressure` in `homepageData.ts`.
- Purpose journey implemented earlier: verses 2.13, 2.20, 15.7, 3.30, 18.46, 18.65, 18.66 added.
- Go Deeper links use existing routes only: `/mindfulness`, `/stepin` (video teachings + ThinkGita study — no dedicated Karma Yoga/dharma resources exist, so no topic-specific resource links may be fabricated), `/meditation`, all-journeys listing (`/#what-are-you-facing`) — no new or placeholder destinations.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content; practices may reference chanting Krishna's name without quoting unverified mantra text.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is.
- Production build passes; all 37 verse references across nine journeys resolve.

## Open questions & assumptions

- Browser testing not performed in-session; live-site verification pending: Work & Pressure tile opens correct journey, full-verse overlays expand/close, six reflection dots navigate, layout correct on mobile and desktop.
- Verse selections for Wisdom sections are flexible ("most relevant rather than overcrowding").
- All verse translations assumed consistent with existing project sources.