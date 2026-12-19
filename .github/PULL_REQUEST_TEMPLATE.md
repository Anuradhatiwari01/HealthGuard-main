## Linked Issue

Closes #

## Summary

### What changed?
<!-- Briefly describe your changes. -->

### Why?
<!-- Explain the problem solved or motivation. -->

### How was this tested?
<!-- Describe manual test steps, routes checked, and command output (e.g., `npm run build`). -->

## Screenshots / Screen Recordings

<!-- Required for UI changes. Add before/after screenshots if applicable. Write "N/A" for non-UI changes. -->

## AI Assistance

- **AI assistance used?**: <!-- Yes / No -->
- **If yes, how?**: <!-- e.g., brainstorming, boilerplate, debugging — briefly describe what you used and how you verified it. -->

## Checklist

- [ ] Linked to an assigned issue using `Closes #<number>`
- [ ] `npm run build` passes locally
- [ ] No secrets, API keys, or `.env.local` files committed
- [ ] No unrelated changes or stray files
- [ ] Documentation updated if behavior, routes, or env vars changed
- [ ] I understand, tested, and **can explain every line** of this change

## Health-App Safety & Security Checklist

> See [`CONTRIBUTING.md`](CONTRIBUTING.md#11-health-app-specific-rules) for full rules. Check what applies or mark N/A.

- [ ] No real or realistic patient/user data included (obviously fake sample data only)
- [ ] No unverified medical claims, diagnoses, or dosage advice added to the UI or chatbot
- [ ] If touching `lib/chatAgent.ts` or `lib/safetyGuardrails.ts`: cited a reputable medical source (WHO, ACOG, NHS) below and did **not** weaken emergency detection
- [ ] If touching auth, `middleware.ts`, RLS policies, or `database/schema.sql`: explained the security impact above

### Medical / Security References (if applicable)
<!-- Link reputable sources (WHO, ACOG, NHS) or summarize security impact. -->
