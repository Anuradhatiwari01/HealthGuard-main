#!/usr/bin/env bash
set -euo pipefail

# Run after `gh auth login` from the repository root.
# Idempotent: uses --force so existing labels are updated cleanly.

gh label create "beginner" --color "0E8A16" --description "WOCS 2 pts: docs, typos, small fixes" --force
gh label create "intermediate" --color "FBCA04" --description "WOCS 5 pts: bug fixes, tests, small features" --force
gh label create "advanced" --color "D93F0B" --description "WOCS 11 pts: major features, refactors, architecture" --force
gh label create "good first issue" --color "7057FF" --description "Good starter issue with clear scope" --force
gh label create "help wanted" --color "008672" --description "Extra attention needed; open to contributors" --force
gh label create "bug" --color "D73A4A" --description "Something isn't working as expected" --force
gh label create "enhancement" --color "A2EEEF" --description "New feature or request" --force
gh label create "documentation" --color "0075CA" --description "Improvements or additions to documentation" --force
gh label create "ui/ux" --color "C5DEF5" --description "Visual design, layout, or user experience" --force
gh label create "accessibility" --color "BFD4F2" --description "Keyboard navigation, screen reader, ARIA, or contrast" --force
gh label create "security" --color "B60205" --description "Auth, secrets, RLS, or vulnerability hardening" --force
gh label create "chatbot" --color "5319E7" --description "AI educational chatbot and safety guardrails" --force
gh label create "database" --color "006B75" --description "Supabase schema, migrations, or RLS policies" --force
gh label create "auth" --color "1D76DB" --description "Clerk authentication or middleware" --force
gh label create "tests" --color "BFDADC" --description "Automated tests and test tooling" --force
gh label create "refactor" --color "CFD3D7" --description "Code restructuring without changing behavior" --force
gh label create "wocs" --color "FF7B72" --description "Open for Winter of Code Social (WOCS) contributors" --force

echo "All 17 labels created/updated."
