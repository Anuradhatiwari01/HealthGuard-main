**Title:** Add unit tests for the safety guardrails (emergency detection)

**Labels:** `intermediate`, `chatbot`, `tests`, `help wanted`, `wocs`

---

**Difficulty:** Intermediate (5 pts)

### Background
`lib/safetyGuardrails.ts` is the most safety-critical logic in the app. It detects emergency keywords, assigns risk levels (`low`, `medium`, `high`, `critical`), and applies pregnancy-week-specific thresholds. `package.json` currently has **no test runner or `test` script**, so a keyword-list edit could silently stop an emergency from being flagged.

### Exported API verified in `lib/safetyGuardrails.ts`
- `SafetyCheck` (interface, line 3)
- `checkSafety(message: string, pregnancyWeek?: number): SafetyCheck` (line 49)
- `validateAIResponse(response: string)` (line 159)
- `enhanceResponseWithSafety(response: string, safetyCheck: SafetyCheck): string` (line 217)
- `getRiskLevelColor(riskLevel: string): string` (line 239)
- `getRiskLevelIcon(riskLevel: string): string` (line 255)

Note: `lib/chatAgent.ts` (line 240) also exports a separate `detectEmergency(message: string)` helper with its own keyword list — optionally include tests for it or note any mismatch in a separate issue.

### Tasks
1. Add a minimal test runner (Vitest recommended for TS/ESM compatibility) and an `npm test` script in `package.json`.
2. Write tests for the exported functions covering:
   - Each emergency category (severe pain, bleeding, breathing problems, contractions, fluid leakage / water breaking, high fever)
   - Non-emergency messages that must **not** be flagged as critical
   - Varied phrasing and casing (uppercase, mixed case, punctuation)
   - Week-specific behavior (same symptom at week 10 vs. week 36, plus week 20)
   - `validateAIResponse()` (directive medical advice patterns, definitive language, missing disclaimers)
   - `enhanceResponseWithSafety()` (emergency prepend, doctor prompt, disclaimer append)
3. If you find a gap or false negative, open a separate issue — do **not** silently change safety rules in this PR.
4. Document `npm test` in `README.md` (and `CONTRIBUTING.md`).

### Acceptance criteria
- `npm test` passes locally.
- At least 15 meaningful test cases across the categories above.
- Test data is obviously fake — no real patient data.
- No existing keyword or rule is weakened or removed.

### Notes
Any change to safety behavior must cite a reputable source (WHO, ACOG, NHS) in the PR.

**Related files:**
- `lib/safetyGuardrails.ts`
- `lib/chatAgent.ts` (line 240, optional check)
- `package.json`
- `README.md`, `CONTRIBUTING.md`
