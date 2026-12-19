**Title:** Move the chatbot knowledge base out of code into data files with source citations

**Labels:** `intermediate`, `chatbot`, `refactor`, `help wanted`, `wocs`

---

**Difficulty:** Intermediate (5 pts)

### Background
The pregnancy knowledge base (`PREGNANCY_KNOWLEDGE_BASE`: `nutrition`, `back_pain`, `hospital_timing`, `safe_exercises`, `general_advice`) is hardcoded directly inside `lib/chatAgent.ts` (lines 5–29). Adding or reviewing medical content currently requires editing TypeScript, so clinicians and non-developers cannot easily contribute, and entries do not record where a claim came from.

`zod` (`^3.25.76`) is already installed in `package.json` (line 69), so no new dependency is required for schema validation.

### Tasks
1. Move `PREGNANCY_KNOWLEDGE_BASE` into structured data files (JSON, or Markdown with front matter) under `data/knowledge/`, one file per category.
2. Give each entry: `id`, `category`, `weekRange`, `content`, `sources` (array of `{ name, url }`), and `lastReviewed`.
3. Add a loader in `lib/` validated with Zod that fails loudly with a readable error on malformed entries.
4. Update `lib/chatAgent.ts` (`retrieveKnowledge()` and constructor) to use the loader without changing chatbot behavior.
5. Write `docs/KNOWLEDGE_BASE.md` explaining how to add, format, and medically review entries.
6. Add a reputable source (WHO, ACOG, or NHS) for at least the first-trimester nutrition entries.

### Acceptance criteria
- No knowledge text remains hardcoded in `lib/chatAgent.ts`.
- Invalid entries fail Zod validation with a readable error message.
- The chatbot answers the same 5 sample questions as before (list before/after prompts and outputs in the PR).
- A contributor can add an entry without touching TypeScript.

### Notes
This unblocks the planned vector-database RAG work and makes medical content reviewable.

**Related files:**
- `lib/chatAgent.ts` (lines 5–29, 90–132)
- `package.json` (line 69 — `zod`)
