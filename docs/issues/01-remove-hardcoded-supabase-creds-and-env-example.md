**Title:** Remove hardcoded Supabase credentials from docs and verify .env.example

**Labels:** `beginner`, `documentation`, `security`, `good first issue`, `wocs`

---

**Difficulty:** Beginner (2 pts)

### Background
`SUPABASE_SETUP.md` (lines 16–17) still shows a hardcoded Supabase project URL and a truncated JWT-like anon key prefix, and claims env vars are "already configured in `.env.local`". New contributors cannot use those values, and credentials should never live in documentation.

In addition:
- `AI_CHATBOT_SETUP.md` (line 147) names the OpenAI variable `VITE_OPENAI_API_KEY` (a Vite convention), while this is a Next.js app whose core AI agents actually read `GEMINI_API_KEY` (and only `app/api/test-simple/route.ts` reads `OPENAI_API_KEY`).
- `FIX_CONSOLE_ERRORS.md` (line 79) has a truncated variable name (`NEXT_PUBLIC_SUPABASE_ANON_K`).
- A draft `.env.example` and `.gitignore` rule (`!.env.example`) were added locally during WOCS setup; please verify every variable against the codebase and confirm nothing is missing or inconsistent.

### Tasks
1. Replace the hardcoded URL and key prefix in `SUPABASE_SETUP.md` (lines 16–17) with placeholders (`https://your-project-ref.supabase.co`, `your-anon-key`), and remove the "already configured in `.env.local`" wording.
2. Search the repo for every `process.env.*` usage and verify `.env.example` lists a placeholder and one-line comment for each variable (Clerk, Supabase, Gemini, OpenAI, `DEMO_SEED_KEY`).
3. Confirm `.env*` is ignored in `.gitignore` and `!.env.example` is **not** ignored.
4. Fix the env var name and provider notes in `AI_CHATBOT_SETUP.md` (line 147) to match the code (`GEMINI_API_KEY` for `lib/chatAgent.ts`, `lib/aiAgent.ts`, `lib/smartReminderAgent.ts`; `OPENAI_API_KEY` only for `app/api/test-simple/route.ts`), and fix the truncated `NEXT_PUBLIC_SUPABASE_ANON_K` in `FIX_CONSOLE_ERRORS.md` (line 79).
5. Double-check the "Environment Variables" and "Getting Started" sections of `README.md` so they match `.env.example` and the code.

### Acceptance criteria
- No real URL, key, or token remains in any tracked file (paste your sanitized `git grep` check output in the PR — never paste actual key values).
- `.env.example` lists every variable the code reads with placeholders and comments.
- Docs and code agree on variable names (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `DEMO_SEED_KEY`).

### Hints
Run `git grep -n "process.env"` to list usages. Never paste real keys in the PR or comments.

**Related files:**
- `SUPABASE_SETUP.md` (lines 16–17)
- `AI_CHATBOT_SETUP.md` (line 147)
- `FIX_CONSOLE_ERRORS.md` (lines 78–83)
- `.env.example`, `.gitignore` (lines 20–21), `README.md`
- `lib/supabase.ts` (lines 3–4), `scripts/seed-demo-data.ts` (lines 179–180)
- `lib/chatAgent.ts` (line 73), `lib/aiAgent.ts` (line 51), `lib/smartReminderAgent.ts` (line 25)
- `app/api/test-simple/route.ts` (line 16), `app/api/test-ai/route.ts` (lines 13–14), `app/api/seed-demo-data/route.ts` (lines 8, 10)
