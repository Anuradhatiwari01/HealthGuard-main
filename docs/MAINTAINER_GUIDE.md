# Maintainer Guide — HealthGuard AI (WOCS)

This guide is for project admins and maintainers running **HealthGuard AI** during **[Winter of Code Social (WOCS)](https://woc.codesocial.tech)** (Nov 1, 2026 – Jan 31, 2027).

## 1. Triaging & Honest Difficulty Labeling

Every issue scored under WOCS must carry a label matching its **real engineering scope**:

| Label | Points | Scope & Examples in This Repo |
| --- | --- | --- |
| `beginner` | **2 pts** | Docs fixes, removing outdated env var notes, typo fixes, moving misplaced static assets, small UI polish, adding one sourced entry to `PREGNANCY_KNOWLEDGE_BASE`. |
| `intermediate` | **5 pts** | Fixing real hook bugs (`useChat.ts`, `useRealtimeVitalSigns.ts`), adding toast notifications (`TODO`s in `chat-modal.tsx`), setting up a test runner + unit tests, adding accessibility attributes, adding a new vital sign type across UI/schema. |
| `advanced` | **11 pts** | Architectural refactors (moving AI agents behind server API routes with streaming), restoring proper Clerk middleware + RLS end to end, vector-DB RAG, full multi-language i18n, voice input/output, calendar sync. |

**Triage checklist:**
- Remove `needs-triage` once labeled.
- Apply `wocs` to issues open for program points, plus relevant domain labels (`bug`, `enhancement`, `documentation`, `ui/ux`, `accessibility`, `security`, `chatbot`, `database`, `auth`).
- Do **not** inflate a typo or doc tweak into `intermediate`/`advanced` to hand out extra points.
- Split oversized issues into smaller, reviewable tasks when helpful.

## 2. Writing Good First Issues

Use the **Good First Issue (Maintainer)** template ([`.github/ISSUE_TEMPLATE/good_first_issue.yml`](../.github/ISSUE_TEMPLATE/good_first_issue.yml)). Every starter issue should include:
- Clear context (why the change matters)
- Exact file paths to edit
- Checkable acceptance criteria
- Exact testing steps (`npm run build` and manual route checks)
- Brief hints or links to docs/patterns

## 3. Assignment Rules

- **Open to all**: Never reserve issues for specific people or handle assignments solely in private DMs.
- **First quality comment with a plan**: Ask contributors to state briefly how they plan to tackle the issue before assigning.
- **Limit**: 1–2 active assigned issues per contributor at a time.
- **Track status**: Add the `assigned` label when assigning; remove it when unassigned.
- **Inactivity**: If there is no progress or update after about **7 days**, leave a polite check-in and reassign if the contributor doesn't respond or releases the issue. <!-- TODO: confirm inactivity window (default: 7 days) -->

## 4. Review & Merge Rules

- **Human review is mandatory** on every PR.
- **Never enable auto-merge** on scored WOCS PRs.
- **Conflict of interest**: If a PR is opened by a friend, family member, or teammate, request a **second independent reviewer** before merging.
- Verify the PR checklist: linked issue (`Closes #`), `npm run build` (and CI) passing, screenshots for UI changes, no secrets/patient data, and AI-assistance disclosure.
- **Never block or restrict a WOCS participant** (repo block, ban, etc.) without **emailing [codesocialcommunity@gmail.com](mailto:codesocialcommunity@gmail.com) first with evidence** (links/screenshots).

## 5. Handling AI-Generated or Low-Effort PRs

If a PR looks bulk-generated, unverified, spammy, or unrelated to the assigned issue:
1. Do **not** merge it and do **not** scold the contributor publicly.
2. Reply politely pointing to the AI policy in [`CONTRIBUTING.md`](../CONTRIBUTING.md#10-ai-assisted-contribution-policy). Example:
   > Thanks for opening this PR! Under WOCS rules, contributors must understand, test, and be able to explain every line they submit, and PRs must stay focused on the linked issue. This PR appears to include unverified/low-effort changes, so I'm closing it without review. Feel free to review `CONTRIBUTING.md` and submit a focused, tested update on a fresh PR!
3. Close the PR and, if repeated spam occurs, report it with links to [codesocialcommunity@gmail.com](mailto:codesocialcommunity@gmail.com).

## 6. Extra Care for Chatbot, Safety & Security PRs

- **Chatbot & safety guardrails** (`lib/chatAgent.ts`, `lib/safetyGuardrails.ts`):
  - Require a reputable medical source citation (WHO, ACOG, NHS) for any knowledge, keyword, threshold, or guidance change.
  - Reject any change that weakens, removes, or bypasses emergency detection or disclaimers.
  - Reject diagnostic claims or medication dosage advice.
- **Auth, database & RLS** (`middleware.ts`, `database/schema.sql`, `database/migration_*.sql`, `app/api/**`):
  - Verify the PR explains security impact and does not expose server keys via `NEXT_PUBLIC_*` or bypass RLS policies.

## 7. Label Sync Commands (`gh` CLI)

Run once from the repository root (requires [GitHub CLI](https://cli.github.com/) authenticated with repo admin permissions) to create or update the labels defined in [`.github/labels.yml`](../.github/labels.yml):

```bash
gh label create "beginner" --color "0E8A16" --description "WOCS Beginner (2 pts): docs, typos, simple copy or KB updates" --force
gh label create "intermediate" --color "FBCA04" --description "WOCS Intermediate (5 pts): bug fixes, tests, small features" --force
gh label create "advanced" --color "D93F0B" --description "WOCS Advanced (11 pts): major features, refactors, architecture" --force
gh label create "good first issue" --color "7057FF" --description "Good starter issue with clear scope and acceptance criteria" --force
gh label create "help wanted" --color "008672" --description "Extra attention needed; open to contributors" --force
gh label create "bug" --color "D73A4A" --description "Something isn't working as expected" --force
gh label create "enhancement" --color "A2EEEF" --description "New feature or improvement request" --force
gh label create "documentation" --color "0075CA" --description "Improvements or additions to documentation" --force
gh label create "ui/ux" --color "F9D0C4" --description "Visual design, layout, responsiveness, or user experience" --force
gh label create "accessibility" --color "5319E7" --description "Keyboard navigation, screen reader, ARIA, or contrast improvements" --force
gh label create "security" --color "B60205" --description "Authentication, secrets, RLS, or vulnerability hardening" --force
gh label create "chatbot" --color "C5DEF5" --description "AI educational chatbot and safety guardrails" --force
gh label create "database" --color "1D76DB" --description "Supabase schema, migrations, queries, or RLS policies" --force
gh label create "auth" --color "BFD4F2" --description "Clerk authentication, session handling, or middleware" --force
gh label create "needs-triage" --color "EDEDED" --description "Needs maintainer review and difficulty labeling" --force
gh label create "assigned" --color "006B75" --description "Currently assigned to a contributor" --force
gh label create "blocked" --color "E11D21" --description "Waiting on another issue, decision, or external dependency" --force
gh label create "wocs" --color "4F46E5" --description "Open for Winter of Code Social (WOCS) contributors" --force
```

---

## 8. Starter Issue Backlog (15 Grounded Ideas)

These are **not** yet created on GitHub. Copy them into issues using the templates above once you're ready to open WOCS tasks.

### Beginner (2 pts)

1. **Fix outdated env vars and claims in `AI_CHATBOT_SETUP.md`**
   - **Difficulty**: Beginner (`beginner`, `good first issue`, `documentation`, `chatbot`, `wocs`)
   - **Description**: `AI_CHATBOT_SETUP.md` lists `VITE_OPENAI_API_KEY`, outdated LangChain/OpenAI versions, and claims streaming and local-only chat history. Update it to match `lib/chatAgent.ts` (`@google/generative-ai`, `GEMINI_API_KEY`, `gemini-2.5-flash`, non-streaming) and accurate data-flow notes.
   - **Acceptance criteria**: No `VITE_` references remain; provider, model, env var name, and data-storage statements match the current code; links to `README.md` and `CONTRIBUTING.md`.

2. **Remove hardcoded Supabase URL/key prefix from `SUPABASE_SETUP.md` and fix typo in `FIX_CONSOLE_ERRORS.md`**
   - **Difficulty**: Beginner (`beginner`, `good first issue`, `documentation`, `security`, `wocs`)
   - **Description**: Replace the real project URL and truncated JWT prefix in `SUPABASE_SETUP.md` (lines 16–17) with placeholders, and fix the truncated `NEXT_PUBLIC_SUPABASE_ANON_K` line in `FIX_CONSOLE_ERRORS.md` (line 79).
   - **Acceptance criteria**: Only placeholder values appear in both docs; `FIX_CONSOLE_ERRORS.md` spells `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `GEMINI_API_KEY` accurately; link to `.env.example`.

3. **Move misplaced education images from `HealthGuardv1-main/public/` into `public/`**
   - **Difficulty**: Beginner (`beginner`, `good first issue`, `bug`, `ui/ux`, `wocs`)
   - **Description**: 17 education images (e.g. `healthy-pregnancy-food.png`, `baby-movement-pregnancy.jpg`, `prenatal-yoga.png`, `week-24-pregnancy-development.jpg`) sit inside `HealthGuardv1-main/public/` instead of root `public/`, causing broken images on `/education` (`components/education/for-you-tab.tsx`).
   - **Acceptance criteria**: Images are moved to `public/`; empty nested `HealthGuardv1-main/` folder removed; education page screenshots confirm images render; `npm run build` passes.

4. **Enable RLS for `smart_suggestions` inside `database/schema.sql`**
   - **Difficulty**: Beginner (`beginner`, `good first issue`, `database`, `security`, `wocs`)
   - **Description**: `database/schema.sql` creates RLS policies for `smart_suggestions` (lines 179–182) but omits `ALTER TABLE smart_suggestions ENABLE ROW LEVEL SECURITY;` (present in `database/migration_add_smart_suggestions.sql`).
   - **Acceptance criteria**: `ALTER TABLE smart_suggestions ENABLE ROW LEVEL SECURITY;` added alongside the other 7 tables in `database/schema.sql`; PR describes the security impact.

5. **Add sourced nutrition or symptom entries to `PREGNANCY_KNOWLEDGE_BASE` in `lib/chatAgent.ts`**
   - **Difficulty**: Beginner (`beginner`, `good first issue`, `chatbot`, `documentation`, `wocs`)
   - **Description**: Add concise, non-diagnostic educational entries (e.g. nausea relief or hydration tips) to `PREGNANCY_KNOWLEDGE_BASE` and matching keyword lookup in `retrieveKnowledge()` in `lib/chatAgent.ts`.
   - **Acceptance criteria**: Entry cites WHO, ACOG, or NHS in the PR; contains no dosage advice or medical claims; emergency keywords are untouched; `npm run build` passes.

### Intermediate (5 pts)

6. **Fix `profile?.pregnancy_week` property mismatch in `lib/hooks/useChat.ts`**
   - **Difficulty**: Intermediate (`intermediate`, `bug`, `chatbot`, `wocs`)
   - **Description**: `lib/hooks/useChat.ts` (line 65) reads `profile?.pregnancy_week`, but `UserProfile` in `lib/hooks/useUserProfile.ts` defines camelCase `pregnancyWeek`. As a result, week-specific chatbot context is always `undefined`.
   - **Acceptance criteria**: `useChat.ts` passes `profile?.pregnancyWeek` cleanly; TypeScript reports no property error on `useChat.ts`; manual check confirms week context is passed; `npm run build` passes.

7. **Fix `useRealtimeVitalSigns.ts` channel filter to use Supabase user UUID**
   - **Difficulty**: Intermediate (`intermediate`, `bug`, `database`, `wocs`)
   - **Description**: `lib/hooks/useRealtimeVitalSigns.ts` (line 25) filters `vital_signs` by Clerk `user.id` (`clerk_user_id`), whereas `vital_signs.user_id` stores the Supabase `users.id` UUID (compare with `lib/hooks/useVitalSigns.ts` line 141).
   - **Acceptance criteria**: Channel subscribes with the Supabase `users.id` UUID; avoids colliding channel names with `useVitalSigns.ts`; PR explains how realtime updates were verified.

8. **Replace `TODO` comments in `components/education/chat-modal.tsx` with toast notifications**
   - **Difficulty**: Intermediate (`intermediate`, `enhancement`, `ui/ux`, `chatbot`, `wocs`)
   - **Description**: Lines 107 and 115 of `components/education/chat-modal.tsx` have `// TODO: Show toast notification` for feedback submission and copy-to-clipboard actions. Wire them up using `sonner` (already installed in `package.json`).
   - **Acceptance criteria**: Toast appears on thumbs up/down feedback and on copy-to-clipboard; `<Toaster />` mounted if needed; screenshots/GIF attached; `npm run build` passes.

9. **Set up Vitest and add unit tests for `lib/safetyGuardrails.ts` and `lib/medicationAnalytics.ts`**
   - **Difficulty**: Intermediate (`intermediate`, `enhancement`, `chatbot`, `wocs`)
   - **Description**: The repo has no test runner. Add a lightweight test setup (e.g., Vitest) and unit tests covering emergency detection, week-specific thresholds, risk levels, disclaimer appending, and `validateAIResponse()` in `lib/safetyGuardrails.ts` (plus core helpers in `lib/medicationAnalytics.ts`).
   - **Acceptance criteria**: `npm test` script added and runs cleanly; covers `low`/`medium`/`high`/`critical` cases and week-specific thresholds; documents how to run tests in `CONTRIBUTING.md` / `README.md`.

10. **Audit and fix accessibility (`aria-*`, labels, keyboard focus) on `/education` and `/emergency`**
    - **Difficulty**: Intermediate (`intermediate`, `accessibility`, `ui/ux`, `wocs`)
    - **Description**: The app currently has only ~20 `aria-*`/`role=`/`tabIndex` attributes across all of `app/` and `components/`. Audit icon-only buttons, modals, inputs, and alerts on `/education` (including `chat-modal.tsx`) and `/emergency`.
    - **Acceptance criteria**: All icon-only buttons have descriptive `aria-label`s; form inputs have associated labels; modals trap/restore focus cleanly; keyboard navigation tested and documented with screenshots/notes.

### Advanced (11 pts)

11. **Move AI agents behind authenticated Next.js API routes (and add streaming to chat)**
    - **Difficulty**: Advanced (`advanced`, `chatbot`, `security`, `wocs`)
    - **Description**: `"use client"` hooks (`useChat.ts`, `useHealthRiskAssessment.ts`, `useSmartReminders.ts`) import agents that read `process.env.GEMINI_API_KEY`, which is unavailable in the browser. Move execution into authenticated server routes (`app/api/chat/route.ts`, etc.), add streaming support for chat responses, and clean up `NEXT_PUBLIC_OPENAI_API_KEY` logging in `app/api/test-ai/route.ts`.
    - **Acceptance criteria**: No client component imports `lib/chatAgent.ts`, `lib/aiAgent.ts`, or `lib/smartReminderAgent.ts` runtime classes; routes verify Clerk auth; `GEMINI_API_KEY` stays strictly server-side; streaming works end to end; `npm run build` passes.

12. **Restore Clerk route protection in `middleware.ts` and align auth + RLS docs**
    - **Difficulty**: Advanced (`advanced`, `auth`, `security`, `database`, `wocs`)
    - **Description**: `middleware.ts` currently checks a non-existent `token` cookie, redirects to `/login` (404), and only matches `/dashboard`, `/profile`, `/admin`. Replace with proper `@clerk/nextjs/server` `clerkMiddleware` protecting app routes while leaving `/`, `/landing`, `/sign-in(.*)`, and `/sign-up(.*)` public, and test Vercel matcher compatibility.
    - **Acceptance criteria**: Unauthenticated users hitting protected routes redirect to `/sign-in`; public routes remain accessible; no redirect loops; security impact documented in PR; `AUTHENTICATION_SETUP.md` updated.

13. **Implement medical history & symptoms profile fields to resolve `useHealthRiskAssessment.ts` TODOs**
    - **Difficulty**: Advanced (`advanced`, `enhancement`, `database`, `wocs`)
    - **Description**: `lib/hooks/useHealthRiskAssessment.ts` (lines 100–105) sends hardcoded empty arrays/zeros for `conditions`, `allergies`, `previousPregnancies`, `complications`, and `recentSymptoms` with `TODO` comments. Add schema migration(s), RLS policies, Settings UI form, and hook wiring.
    - **Acceptance criteria**: Migration SQL + updated `lib/supabase.ts` types; Settings UI lets users enter/update these fields; risk assessment reads real user values; RLS enforces per-user access; screenshots included.

14. **Wire end-to-end internationalization (i18n) for `LanguageSelector` and chatbot**
    - **Difficulty**: Advanced (`advanced`, `enhancement`, `ui/ux`, `chatbot`, `wocs`)
    - **Description**: `components/education/language-selector.tsx` lists 7 languages (`en`, `hi`, `ta`, `te`, `bn`, `mr`, `gu`) as local component state, and `useChat.ts` hardcodes `language: 'English'`. Implement a scalable i18n setup covering Education UI strings and passing the selected language to the chatbot.
    - **Acceptance criteria**: At least English + 1–2 additional languages translated end to end; chatbot receives and responds in the selected language; selection persists; medical disclaimers stay intact in every translated language.

15. **Upgrade chatbot retrieval to vector-DB RAG or add appointment calendar sync**
    - **Difficulty**: Advanced (`advanced`, `enhancement`, `chatbot`, `wocs`)
    - **Description**: Listed on the roadmap in `AI_CHATBOT_SETUP.md` / `README.md`. Either replace keyword lookup in `retrieveKnowledge()` with Supabase `pgvector` embeddings + citations, **or** implement `.ics` export / calendar sync for appointments in `app/appointments/page.tsx`.
    - **Acceptance criteria**: Clear design doc or RFC comment before coding; uses free-tier/local-friendly tooling; includes error handling and documentation updates; `npm run build` passes.
