#!/usr/bin/env bash
# Resize/compress a photo for the web and copy it into assets/img/.
# The original file is never modified.
#
# Usage:
#   tools/add-image.sh <source-photo> <name> [max-width]
#
# Examples:
#   tools/add-image.sh "FOTO_PROJETOS/IC-UAV/20250417_192031.jpg" verlab-uav-depth-camera
#   tools/add-image.sh "FOTO_PROJETOS/Embraer/20250618_170159.jpg" profile 800
#
# Requires ImageMagick (convert).
set -euo pipefail

if [[ $# -lt 2 ]]; then
  sed -n '2,12p' "$0"; exit 1
fi

src="$1"
# clean name: lowercase, spaces/underscores -> hyphens, drop other symbols
name="$(echo "$2" | tr '[:upper:]' '[:lower:]' | sed -E 's/[ _]+/-/g; s/[^a-z0-9-]//g; s/-+/-/g')"
max="${3:-1600}"

dir="$(cd "$(dirname "$0")/.." && pwd)/assets/img"
mkdir -p "$dir"
out="$dir/$name.jpg"

convert "$src" -auto-orient -resize "${max}x${max}>" -strip \
  -sampling-factor 4:2:0 -interlace JPEG -quality 82 "$out"

echo "Saved: assets/img/$name.jpg ($(du -h "$out" | cut -f1))"
