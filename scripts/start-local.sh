#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ ! -f .env.local ]]; then
  echo 'Copiez .env.local.example vers .env.local, puis configurez DATABASE_URL et le code local.' >&2
  exit 1
fi
command -v bun >/dev/null || { echo 'Bun doit déjà être installé.' >&2; exit 1; }
exec bun --env-file=.env.local server.mjs
