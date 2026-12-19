**Title:** Move AI chat calls server-side, add streaming, auth checks, and rate limiting

**Labels:** `advanced`, `chatbot`, `security`, `help wanted`, `wocs`

---

**Difficulty:** Advanced (11 pts)

### Background (verified from code)
The docs describe LangChain + OpenAI GPT-4 with streaming and name the key `VITE_OPENAI_API_KEY`. The actual code differs significantly:

- **Core agents use Google Gemini, not OpenAI**: `lib/chatAgent.ts:73`, `lib/aiAgent.ts:51`, and `lib/smartReminderAgent.ts:25` instantiate `GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')` with `gemini-2.5-flash`.
- **Client-side execution bug**: `"use client"` hooks (`lib/hooks/useChat.ts:4`, `lib/hooks/useHealthRiskAssessment.ts:8`, `lib/hooks/useSmartReminders.ts:5`) import these agents directly. Because `GEMINI_API_KEY` is not `NEXT_PUBLIC_`, it is unavailable in the browser (evaluates to `''`), so calls cannot authenticate client-side — and if prefixed with `NEXT_PUBLIC_`, the secret would leak to every user.
- **No `app/api/chat/route.ts` exists**: `app/api/` currently has only `seed-demo-data`, `test-ai` (logs existence/length of `NEXT_PUBLIC_OPENAI_API_KEY` and calls `pregnancyChatAgent`), and `test-simple` (creates a server-side `ChatOpenAI` `gpt-4o` client using `OPENAI_API_KEY`). Neither test route has Clerk auth, rate limiting, or Zod validation.
- **No streaming yet**: `lib/chatAgent.ts:212` calls `this.model.generateContent(fullPrompt)` (non-streaming).
- **What user data enters prompts**:
  - `lib/chatAgent.ts:135-207`: user message, last 6 conversation history messages, `pregnancyWeek` (currently `undefined` due to a bug in `useChat.ts:65` reading `profile?.pregnancy_week` instead of `profile?.pregnancyWeek`), and `language`.
  - `lib/aiAgent.ts:136-172`: vitals (heart rate, blood pressure, weight, temperature), due date, current week, blood type, medications, medical history, and symptoms.
  - Therefore, the claim in `AI_CHATBOT_SETUP.md` ("no personal health data transmitted") is inaccurate.

### Tasks
1. **Audit first**: Post a brief comment on this issue confirming all LLM clients (`GEMINI_API_KEY` and `OPENAI_API_KEY`), browser reachability, and exact prompt payloads before opening code PRs.
2. Create an authenticated Route Handler (`app/api/chat/route.ts`) that runs `pregnancyChatAgent` server-side, keeps `GEMINI_API_KEY` strictly server-only, and implements **streaming** responses (e.g., `generateContentStream`).
3. Require a signed-in Clerk user on `app/api/chat/route.ts` (and audit/protect or gate `app/api/test-ai/route.ts` and `app/api/test-simple/route.ts`, removing the `NEXT_PUBLIC_OPENAI_API_KEY` debug log).
4. Add per-user rate limiting and return a clear `429` response that the UI displays gracefully.
5. Validate request bodies with Zod (`zod` is already installed); cap message length and conversation history size.
6. Run `lib/safetyGuardrails.ts` checks **server-side** so they cannot be bypassed by callers.
7. Update `lib/hooks/useChat.ts` to call `/api/chat`, handle streaming + `429`/errors cleanly, and fix `profile?.pregnancyWeek`. (Follow-up PRs may similarly move `useHealthRiskAssessment.ts` and `useSmartReminders.ts` behind server routes.)
8. Update `AI_CHATBOT_SETUP.md` and `README.md` so the privacy statement accurately documents what data is sent to the LLM provider.

### Acceptance criteria
- Neither `GEMINI_API_KEY` nor `OPENAI_API_KEY` appears in the client bundle (include the verification check in the PR).
- No `"use client"` hook imports the `pregnancyChatAgent` runtime class directly.
- Unauthenticated requests to `/api/chat` return `401`.
- Rate limiting returns `429` and the chat UI handles it gracefully.
- Invalid or oversized payloads return `400` via Zod validation.
- Streaming and emergency alerts work end to end in `/education`.
- PR includes audit findings, privacy doc updates, and manual test steps.

### Notes
This is a large architectural task — contributors may propose splitting it into smaller PRs (e.g., (1) `/api/chat` + auth + Zod + guardrails + `useChat`, (2) streaming, (3) rate limiting, (4) securing test routes). Keep the issue open to all participants.

**Related files:**
- `lib/chatAgent.ts`, `lib/safetyGuardrails.ts`, `lib/hooks/useChat.ts`
- `lib/aiAgent.ts`, `lib/smartReminderAgent.ts` (context/audit)
- `app/api/test-ai/route.ts`, `app/api/test-simple/route.ts`
- `AI_CHATBOT_SETUP.md`, `README.md`
