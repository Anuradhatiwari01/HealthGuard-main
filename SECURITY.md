# Security Policy

## Reporting a Vulnerability

**Please do not report security vulnerabilities in public GitHub issues, pull requests, or Discord channels.**

To report a vulnerability privately:

1. Use **GitHub Private Vulnerability Reporting**: go to the repository's **Security** tab and click **Report a vulnerability**. <!-- TODO: confirm Private Vulnerability Reporting is enabled in GitHub repo settings -->
2. Or email the maintainer directly at: <!-- TODO: security contact email -->.

### What to Include
- A clear description of the issue and potential impact
- Steps to reproduce (using dummy/fake data only)
- Affected file paths or routes (e.g., `middleware.ts`, `database/schema.sql`, `app/api/...`)
- Any suggested fix, if you have one

> **Important:** Never include real user data, patient health information, or live API keys in a vulnerability report.

## In Scope

We especially welcome reports involving:

- **Authentication & route protection**: Clerk integration, `middleware.ts`, `app/dashboard/layout.tsx`, or unauthorized access to protected routes/APIs (e.g., `/api/seed-demo-data`).
- **Database security & RLS**: Supabase Row Level Security policies in `database/schema.sql` or migrations allowing cross-user data access.
- **Secret / API key exposure**: Keys accidentally committed to git, hardcoded in docs/code, or exposed via `NEXT_PUBLIC_*` variables or client bundles.
- **AI chatbot safety bypasses**: Prompt injections or bugs in `lib/safetyGuardrails.ts` or `lib/chatAgent.ts` that suppress emergency detection, remove disclaimers, or cause unsafe medical advice.

## Out of Scope

- Automated scanners generating noise without a concrete proof of concept
- Denial-of-service testing against deployed third-party infrastructure (Vercel, Supabase, Clerk)
- Issues requiring physical access to a user's device

## Response Expectations

We aim to acknowledge private reports within a few days <!-- TODO: confirm target SLA --> and keep you updated as we investigate and fix the issue. Please give us reasonable time to patch the issue before disclosing it publicly.
