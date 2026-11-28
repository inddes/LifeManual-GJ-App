# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, relationships, etc.).
- Journeys follow a consistent five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.

## Brand personality & voice

- Warm, empathetic, non-judgmental tone throughout.
- Gaudiya Vaishnava spiritual foundation; teachings must stay grounded in authentic scripture, not generic motivational advice.
- Clearly distinguishes original scripture from LifeManual's explanations and practical applications.
- Spiritual detachment is distinguished from emotional indifference; forgiveness never framed as tolerating abuse or abandoning boundaries.

## Visual design & UX direction

- Warm ivory, brown, and gold color palette.
- Typography, spacing, layout, and responsive behavior must match completed journey pages exactly.
- Homepage uses tiles that link to individual journey routes at `/wisdom/[slug]`.
- Scripture verses display inline with existing full-verse overlay experience and close controls — no duplicate reader or new popups.
- Footer disclaimer was previously removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind CSS classes; React hooks. No extra UI packages.

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` component renders any topic by slug lookup from `wisdomTopics.ts` — new journeys require only data entries, no new page components.
- Data files: `src/data/gitaVerses.ts` (scripture with Sanskrit, transliteration, translation, commentary), `src/data/wisdomTopics.ts` (journey content), `src/data/homepageData.ts` (homepage tiles).
- `gitaVerses.ts` now includes chapters 2, 6, 9, 10, 12, 16, 17, 18.
- Never invent Sanskrit, translations, quotations, or verse references — use only verified content.
- Do not modify completed journeys (Anxiety, Overthinking, Anger, Fear), authentication, Supabase config, env vars, shared footer, or unrelated routes.
- Pre-existing TypeScript errors in ChatWidget (CDN import), Contact, and SoulRejuvenation (unused imports) are known and left as-is.

## Open questions & assumptions

- Browser testing is not performed in-session; visual/interaction verification must happen on the live site.
- All verse translations are assumed consistent with existing project sources when added.