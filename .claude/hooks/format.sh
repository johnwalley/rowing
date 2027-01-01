#!/usr/bin/env bash
# PostToolUse hook after an edit: formats the edited files with the repo's
# Prettier, so CI's format:check passes. It runs from the root, where the one
# Prettier config and ignore file are, so ignored and unknown files are left
# alone.
#
# Claude Code (.claude/settings.json) calls it after Edit and Write, whose input
# names the file in tool_input.file_path. Codex (.codex/hooks.json) calls it
# after apply_patch too, whose input is a patch naming each file it adds or
# updates in a "*** Add File: ", "*** Update File: " or "*** Move to: " line.
# Rather than rely on the field that holds the patch, it reads those lines from
# every string in the input. Relative paths are taken from the input's cwd.
set -euo pipefail

input=$(cat)
root=$(cd "$(dirname "$0")/../.." && pwd)
cwd=$(jq -r '.cwd // empty' <<<"$input")
cwd=${cwd:-$PWD}

files=()
while IFS= read -r file; do
  [ -n "$file" ] || continue
  case "$file" in /*) ;; *) file="$cwd/$file" ;; esac
  [ -f "$file" ] || continue
  case "$file" in "$root"/*) files+=("$file") ;; esac
done < <(
  jq -r '.tool_input.file_path // empty' <<<"$input"
  jq -r '.. | strings' <<<"$input" |
    sed -n -E 's/^\*\*\* (Add File|Update File|Move to): (.*[^[:space:]])[[:space:]]*$/\2/p'
)

[ ${#files[@]} -gt 0 ] || exit 0

cd "$root"
node_modules/.bin/prettier --write --ignore-unknown --log-level warn "${files[@]}" >&2
