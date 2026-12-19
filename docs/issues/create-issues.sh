#!/usr/bin/env bash
set -euo pipefail

# Run after `gh auth login` and `./docs/issues/create-labels.sh` from the repository root.
# Checks for existing issue titles before creating to avoid duplicates.
# Never assigns issues — WOCS requires issues to be open to all participants.

EXISTING_TITLES="$(gh issue list --state all --limit 100 --json title --jq '.[].title')"

create_if_missing() {
  local title="$1"
  local labels="$2"
  local body_file="$3"

  if printf '%s\n' "$EXISTING_TITLES" | grep -Fxq "$title"; then
    echo "SKIP (already exists): $title"
    return 0
  fi

  local tmp
  tmp="$(mktemp)"
  # Strip the Markdown metadata header (lines 1-6: Title, blank, Labels, blank, ---, blank)
  tail -n +7 "$body_file" > "$tmp"

  local url
  url="$(gh issue create --title "$title" --body-file "$tmp" --label "$labels")"
  rm -f "$tmp"

  local num="${url##*/}"
  echo "#${num} ${url}"
}

create_if_missing \
  "Remove hardcoded Supabase credentials from docs and verify .env.example" \
  "beginner,documentation,security,good first issue,wocs" \
  "docs/issues/01-remove-hardcoded-supabase-creds-and-env-example.md"

create_if_missing \
  "Add unit tests for the safety guardrails (emergency detection)" \
  "intermediate,chatbot,tests,help wanted,wocs" \
  "docs/issues/02-add-unit-tests-for-safety-guardrails.md"

create_if_missing \
  "Make emergency guidance locale-aware (not just \"call 911\" or \"102/108\")" \
  "intermediate,enhancement,chatbot,ui/ux,help wanted,wocs" \
  "docs/issues/03-make-emergency-guidance-locale-aware.md"

create_if_missing \
  "Move the chatbot knowledge base out of code into data files with source citations" \
  "intermediate,chatbot,refactor,help wanted,wocs" \
  "docs/issues/04-move-chatbot-knowledge-base-to-data-files.md"

create_if_missing \
  "Move AI chat calls server-side, add streaming, auth checks, and rate limiting" \
  "advanced,chatbot,security,help wanted,wocs" \
  "docs/issues/05-move-ai-chat-server-side-auth-rate-limit.md"
