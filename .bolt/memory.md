# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, work pressure, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Nine journeys: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, and **Work & Pressure** — all implemented at `/wisdom/[slug]`.
- Work & Pressure targets employees, business owners, students, parents; emphasizes fulfilling responsibilities while developing spiritual consciousness, not escaping them.

## Brand personality & voice

- Warm, empathetic, non-judgmental tone; accessible to readers who have never encountered the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help or motivational content (Karma Yoga ≠ productivity technique).
- Clearly distinguish original scripture from LifeManual's explanations and practical applications.
- Explain Sanskrit terms (dharma, bhakti, atma, karma-yoga, etc.) in beginner-friendly language.
- Purpose voice: dharma as duty aligned with spiritual nature, not career-finding.
- Loneliness voice: distinguishes solitude from loneliness; spiritual connection complements rather than replaces human companionship.
- Work & Pressure voice: detachment ≠ carelessness or indifference to professional duties; never imply spiritual teachings require accepting workplace exploitation, unsafe conditions, or unreasonable demands; no promises that practice eliminates stress or guarantees success; success redefined beyond salary, status, recognition.

## Visual design & UX direction

- Warm ivory, brown, and gold color palette; match completed journeys' typography, spacing, layout, responsive behavior.
- Homepage tiles link to journeys at `/wisdom/[slug]`.
- Scripture verses display inline with the existing full-verse overlay ("Read Full Verse" panel with close control) — no duplicate readers or new popups; panels auto-scroll into view when opened.
- Reflection section: one question at a time with "Question N of N" counter, progress dots, Previous/Next buttons, gentle placeholders; signed-in users can save to journal, signed-out visitors get a friendly sign-in hint; accessible section label for screen readers.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind CSS; React hooks. No extra UI packages (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` component renders any topic by slug lookup from `wisdomTopics.ts` — new journeys need only data entries, no new page components or routes.
- Data files: `src/data/gitaVerses.ts`, `src/data/wisdomTopics.ts`, `src/data/homepageData.ts`.
- Work & Pressure journey (planned/in progress): verse candidates verified — 2.47, 2.48, 3.30, 9.27, 18.46 already in collection; 6.17 to be added only if verified against project sources (else fall back to 2.48/3.30 for the balance teaching); 3.9/3.19 intentionally omitted to avoid overcrowding. Four teachings map to: sincere work without attachment to results, work as spiritual practice (Karma Yoga), balanced living, redefined success. Homepage Work & Pressure tile repointed from `/mindfulness` to `/wisdom/work-pressure`.
- Purpose journey implemented earlier: verses 2.13, 2.20, 15.7, 3.30, 18.46, 18.65, 18.66 added. `gitaVerses.ts` holds ~30 verses across chapters 2, 3, 5, 6, 9, 10, 12, 15–18 with no duplicates; production build passes.
- Go Deeper links use existing routes only: `/mindfulness` (scripture reader), `/stepin` (video teachings + ThinkGita study — no dedicated Karma Yoga/dharma resources exist, so no topic-specific resource links may be fabricated), `/meditation`, all-journeys listing (`/#what-are-you-facing`) — no new or placeholder destinations.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content; practices may reference chanting Krishna's name without quoting unverified mantra text.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is.

## Open questions & assumptions

- Browser testing not performed in-session; live-site verification pending for recent journeys: tile opens correct journey, full-verse overlays expand/close correctly, reflection dots/buttons work well on mobile and desktop, Step In link loads.
- Work & Pressure: verification of verse 6.17 (Sanskrit/transliteration/translation) pending — fallback plan in place; production build and internal-link checks pending after implementation.
- Verse selections for Wisdom sections are flexible ("most relevant rather than overcrowding").
- All verse translations assumed consistent with existing project sources.