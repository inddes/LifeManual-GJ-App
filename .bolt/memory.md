# Project memory

## Product intent & audience

- LifeManual: a spiritual guidance web app offering structured "journeys" applying Bhagavad Gita teachings to everyday life challenges.
- Audience: people seeking practical spiritual wisdom for real-world problems (anxiety, anger, fear, purpose, loneliness, grief, etc.).
- Journeys follow a five-stage structure: Understand → Wisdom → Reflect → Practice → Go Deeper.
- Twelve journeys implemented at `/wisdom/[slug]`: Anxiety, Overthinking, Anger, Fear, Relationships, Failure, Purpose, Loneliness, Work & Pressure, Self-Control, Grief & Loss, Spiritual Growth — all complete; every homepage life-situation tile routes to its journey.

## Brand personality & voice

- Warm, empathetic, non-judgmental; accessible to readers new to the Gita.
- Gaudiya Vaishnava foundation per Srila Prabhupada's presentation; never reduce scripture to generic self-help.
- Clearly distinguish original scripture from LifeManual explanations; explain Sanskrit terms in beginner-friendly language.
- Grief voice: impermanence teachings never dismiss pain of separation; no healing-timeline promises, no suppression, no speculation about the deceased's karma/destination.
- Chanting referenced as an option without quoting the maha-mantra text anywhere.
- Security/feature-status reporting to user must be honest about residual risks, never overclaiming.

## Visual design & UX direction

- Warm ivory, brown, gold palette; consistent typography, spacing, layout and responsive behavior across journeys.
- Verses display inline with existing "Read Full Verse" overlay panel; no duplicate readers/popups; panels auto-scroll into view.
- Reflection: one question at a time, counter, progress dots, Previous/Next, gentle placeholders; signed-in users save to journal, visitors get a sign-in hint.
- Practice uses the shared 15-minute timer section; journey-specific practices fitted into that standard layout.
- Avoid unnecessary animations, excessive cards, intrusive sign-up prompts; clear back-to-home navigation.
- Floating AI widget is currently a chat-only, locked notice panel (no voice entry points); prior chat+voice version restorable from version history.
- Footer disclaimer was removed and must not be reintroduced.
- Icons from `lucide-react`; JSX + Tailwind; React hooks; no extra UI packages (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Shared `WisdomJourneyPage` renders topics via slug lookup from `wisdomTopics.ts`; new journeys need only data entries (hyphenated slugs need quoted keys). Data files: `src/data/gitaVerses.ts`, `wisdomTopics.ts`, `homepageData.ts`.
- Verse file holds 40 verified verses (asitis.com / Bhagavad-gita As It Is); never invent Sanskrit, translations, quotes, or verse references.
- Go Deeper links use existing routes only (`/mindfulness`, `/stepin`, `/meditation`, scripture reader, journeys listing) — never fabricate pages that don't exist.
- Do not modify completed journeys, authentication, Supabase config, env vars, shared footer/components, or unrelated routes.
- Known pre-existing TS errors: ChatWidget (CDN import), Contact, SoulRejuvenation (unused imports); build otherwise passes and must keep passing.
- **Phase 1 AI lockdown deployed and tested (live):**
  - Legacy OpenAI functions (`ai-chat`, `realtime-session`) guarded with reversible server-side kill-switch → 503, no billable calls.
  - `vapi-chat` gatekeeper enforces server-side admin check: token verified against Supabase auth + email against admin allowlist (currently **empty** → text chat fully off, fail-closed). Admin rate limiting preserved.
  - `vapi-client.ts` sends real sign-in token (not public key); `useVapiChat.ts` updated; `VapiAIWidget.tsx` rewritten chat-only/locked.
  - All enforcement is server-side; browser edits cannot re-enable. Rollback: delete marked guard blocks or restore widget from Version History.
  - n8n RAG: untouched, disconnected; restoration deferred to a later phase after security review.
- User approved this plan and implementation is complete.

## Open questions & assumptions

- **Blocked on user input:** admin allowlist is empty — need the LifeManual email of the administrator to enable text chat for that account.
- **User must do in Vapi dashboard:** domain restriction to lifemanual.online (or rotate public key — two public values would then need updating), set hard monthly spend cap, confirm no phone/outbound-calling features. Until then, out-of-site voice access via public credentials remains possible.
- Unverified: n8n RAG workflow health outside the project; legacy functions' cloud state; Vapi billing posture.
- Earlier browser testing of Spiritual Growth journey (tile routing, timer, verse panels, reflection dots, responsive) still pending.
- Phase 2 proposed (full AI Control Centre) but not yet planned/approved.