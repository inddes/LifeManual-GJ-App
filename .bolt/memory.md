# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Seven journeys total: Anxiety, Overthinking, Anger, Fear, Relationships, Failure (all completed, protected) and **Purpose** (in progress — build approved, not yet implemented).

## Brand personality & voice

- Warm, empathetic, non-judgmental tone; accessible to readers who have never encountered the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help or motivational content.
- Clearly distinguish original scripture from LifeManual's explanations and practical applications.
- Explain Sanskrit terms (dharma, bhakti, etc.) in simple beginner-friendly language.
- Purpose journey voice notes: dharma explained in proper scriptural context (duty aligned with spiritual nature), not as career/passion-finding; spiritual purpose distinguished from — not opposed to — family, career and responsibilities; practice framed as a beginning, not instant revelation.

## Visual design & UX direction

- Warm ivory, brown, and gold color palette; match completed journeys' typography, spacing, layout, responsive behavior.
- Homepage tiles link to journeys at `/wisdom/[slug]`.
- Scripture verses display inline with existing full-verse overlay experience and close controls — no duplicate reader or new popups.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind CSS classes; React hooks. No extra UI packages.

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` component renders any topic by slug lookup from `wisdomTopics.ts` — new journeys need only data entries, no new page components; no route changes needed.
- Data files: `src/data/gitaVerses.ts`, `src/data/wisdomTopics.ts`, `src/data/homepageData.ts`.
- Purpose implementation plan (approved): add six verified verses to `gitaVerses.ts` (2.13, 2.20, 15.7, 3.30, 18.46, 18.65–66; 9.27 already present) bringing total to 24 verses across chapters 2, 3, 6, 9, 10, 12, 15–18; add full `purpose` topic entry; repoint homepage Purpose tile from `/mindfulness` to `/wisdom/purpose`.
- Purpose Go Deeper links limited to existing routes: `/mindfulness` (scripture reader), `/stepin` (beginner resources incl. "Why am I here?", "Who am I?", "Who is Krishna?", "What is bhakti?"), Meditation page, all-journeys listing — no new or placeholder destinations.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is.

## Open questions & assumptions

- Browser testing is not performed in-session; visual/interaction verification (tile link, verse overlays, mobile/desktop layouts) must happen on the live site.
- Verse selections for the Wisdom section are flexible ("most relevant rather than overcrowding") — final picks made during implementation.
- All verse translations assumed consistent with existing project sources when added.