#!/usr/bin/env bash
# Leak check for the files git would publish (tracked + new, not ignored).
# Uses gitleaks if installed, else Docker. Run before every commit: npm run leaks
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
while IFS= read -r -d '' f; do
  if [ -f "$f" ]; then
    mkdir -p "$tmp/$(dirname "$f")"
    cp "$f" "$tmp/$f"
  fi
done < <(git ls-files -z --cached --others --exclude-standard)

status=0

# Private word list (client names), one per line, kept outside the repo.
words_file="${LEAK_WORDS_FILE:-/code/mct/data/private/leak-words.txt}"
if [ -s "$words_file" ]; then
  words="$(grep -v '^[[:space:]]*$' "$words_file" | tr -d '\r' | paste -sd'|' -)"
  if [ -n "$words" ]; then
    pattern="\\b($words)"
    if (cd "$tmp" && find . -type f | grep -iE "$pattern"); then
      echo "leak-check: private word in a file path"; status=1
    fi
    # All files, svg included (gitleaks skips images).
    if (cd "$tmp" && grep -rlIiE "$pattern" .); then
      echo "leak-check: private word in the files above"; status=1
    fi
  fi
else
  echo "leak-check: no word list at $words_file, skipping the private word check"
fi

if command -v gitleaks >/dev/null 2>&1; then
  gitleaks dir "$tmp" --config .gitleaks.toml --no-banner --redact || status=1
else
  docker run --rm -v "$tmp:/repo" -v "$PWD/.gitleaks.toml:/gitleaks.toml:ro" \
    zricethezav/gitleaks:latest dir /repo --config /gitleaks.toml --no-banner --redact || status=1
fi

exit $status
