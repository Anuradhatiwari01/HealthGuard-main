**Title:** Make emergency guidance locale-aware (not just "call 911" or "102/108")

**Labels:** `intermediate`, `enhancement`, `chatbot`, `ui/ux`, `help wanted`, `wocs`

---

**Difficulty:** Intermediate (5 pts)

### Background
Emergency guidance currently mixes **US** wording (`call 911`, `emergency room`) in the chatbot, risk predictor, and guardrails with **India** numbers (`102 / 108`, `+91-98765-*`) on the Emergency page. Wrong emergency guidance is a real safety problem in a health app — users need the number for their own country (e.g., `911` US/Canada, `112` EU, `102/108/112` India, `999` UK, `000` Australia) and a safe generic fallback.

### Current locations verified in the codebase
**US-specific text (`911` / `emergency room`):**
- `components/education/chat-modal.tsx:160` (`call 911 or go to the emergency room immediately`)
- `components/ai-risk-predictor/medical-disclaimers.tsx:32` (`Call Emergency: 911`)
- `lib/safetyGuardrails.ts:77` (`Call 911 or go to emergency room immediately`)
- `lib/safetyGuardrails.ts:140-141` (`Call 911 immediately` / `Go to the nearest emergency room`)

**Input-detection keyword lists (keep detecting emergency numbers users type):**
- `lib/safetyGuardrails.ts:15` (`'911'` — consider adding `'112'`, `'102'`, `'108'`, `'999'`, `'000'`)
- `lib/chatAgent.ts:43` (`"911"` — same note)

**India-specific numbers & hardcoded sample phones on Emergency page:**
- `components/emergency/emergency-hero-section.tsx:8,24,36` (`tel:102`, `102 / 108`, `tel:+91-98765-43210`)
- `components/emergency/emergency-status-selector.tsx:25` (`(102/108)`)
- `components/emergency/emergency-contacts.tsx:13,26,39,47` (`102 / 108` and placeholder `+91-98765-*` phones)
- `components/emergency/pregnancy-emergency-guide.tsx:155` (`tel:102`)
- `components/emergency/warning-signs-section.tsx:70` (`tel:102`)
- `components/emergency/medical-info-card.tsx:18` (`+91-98765-43210`)

### Tasks
1. Verify all locations above and check for any other hardcoded emergency numbers or region-specific wording.
2. Create a typed lookup (for example `lib/emergencyNumbers.ts`) mapping country codes to emergency numbers, with a safe generic fallback telling the user to contact local emergency services.
3. Let the user choose their country (profile setting or editable default in the UI). Do **not** use IP geolocation without consent.
4. Use the lookup everywhere emergency guidance is shown (Emergency page, Medical Disclaimers, chatbot emergency alerts, `lib/safetyGuardrails.ts`).
5. Cite an official source for each emergency number in a comment or doc.
6. Do **not** remove `'911'` from input-detection keyword lists (optionally expand them to recognize other countries' emergency numbers too).

### Acceptance criteria
- No hardcoded `911`, `102`, or `108` remains in user-facing text except as country entries in the lookup (detection keyword lists are exempt).
- At least 10 countries plus a safe fallback.
- Works on `/emergency`, `/ai-risk-predictor`, and in chatbot emergency alerts (`/education`).
- Before/after screenshots included in the PR.

### Hints
`Intl.DisplayNames` can supply localized country names. Verify numbers against an official source (e.g., government portals or ITU/GSMA lists).
