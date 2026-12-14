#!/usr/bin/env bash
# Usage: scripts/figma-import.sh <batch-id> <slug> <pageId> <submitUrl>
# Inlines the design, POSTs it to the html_to_figma submit URL and records the
# inline + import checkpoints. Prints only the new top frame id (or an error).
# Get <submitUrl> from the html_to_figma tool (nodeId = pageId).
set -euo pipefail
B=$1; S=$2; PAGE=$3; URL=$4
D=prospects/$S/design
node scripts/inline.mjs "$D/index.html" "$D/figma.html" >/dev/null
node scripts/checkpoint.mjs done "$B" "$S.inline" --in "$D/index.html" --in "prospects/$S/assets" --in scripts/inline.mjs --out "$D/figma.html" >/dev/null
R=$(curl -sf -X POST "$URL" -H "Content-Type: text/html" --data-binary @"$D/figma.html") || { echo "import failed"; exit 1; }
ID=$(echo "$R" | grep -oE '"nodeIds":\["[0-9]+:[0-9]+' | grep -oE '[0-9]+:[0-9]+$' || true)
[ -n "$ID" ] || { echo "no node id in response: $R"; exit 1; }
node scripts/checkpoint.mjs done "$B" "$S.import" --in "$D/figma.html" --value "$PAGE" --remote designId="$ID" >/dev/null
echo "$ID"
