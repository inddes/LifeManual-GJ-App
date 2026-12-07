# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Eight journeys: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, and **Loneliness** — all implemented.

## Brand personality & voice

- Warm, empathetic, non-judgmental tone; accessible to readers who have never encountered the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help or motivational content.
- Clearly distinguish original scripture from LifeManual's explanations and practical applications.
- Explain Sanskrit terms (dharma, bhakti, atma, sharana, Paramatma, suhrit, etc.) in beginner-friendly language.
- Purpose voice: dharma as duty aligned with spiritual nature, not career/passion-finding; practice framed as a beginning, not instant revelation.
- Loneliness voice: distinguishes solitude from emotional loneliness; loneliness framed as not a spiritual verdict; spiritual connection (Paramatma as eternal friend, bhakti, sadhu-sanga) complements rather than replaces human companionship.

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
- Loneliness journey verified end-to-end (data wiring, components, verse resolution): six reflect questions (r1–r6), four teachings resolving to verses 5.29, 18.61, 15.7, 10.9 (all present with Sanskrit, transliteration, translation, commentary). Inspection only — no code changes needed.
- Purpose journey implemented earlier: verses 2.13, 2.20, 15.7, 3.30, 18.46, 18.65, 18.66 added; homepage Purpose tile repointed from `/mindfulness` to `/wisdom/purpose`. `gitaVerses.ts` holds ~29 verses across chapters 2, 3, 5, 6, 9, 10, 12, 15–18 with no duplicates; production build passes.
- Go Deeper links use existing routes only: `/mindfulness` (scripture reader), `/stepin` (beginner resources), `/meditation`, all-journeys listing (`/#what-are-you-facing`) — no new or placeholder destinations.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content; practices may reference chanting Krishna's name without quoting unverified mantra text.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is.

## Open questions & assumptions

- Browser testing not performed in-session; live-site verification pending for both recent journeys: tile opens correct journey, full-verse overlays expand/close correctly, reflection dots/buttons work well on mobile and desktop, Step In link loads beginner resources.
- Loneliness homepage tile/routing assumed wired like other journeys (not yet visually confirmed).
- Verse selections for Wisdom sections are flexible ("most relevant rather than overcrowding").
- All verse translations assumed consistent with existing project sources.