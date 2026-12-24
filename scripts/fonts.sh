#!/usr/bin/env bash
# Optional regeneration of the committed font subsets. Requires FontTools with Brotli.
set -eu
mkdir -p src/app/fonts
for family in sans mono; do
  if [ "$family" = sans ]; then
    file=Geist-Variable
    chars="U+0000-00FF,U+2000-206F,U+20AC,U+2190-2199,U+2212"
  else
    file=GeistMono-Regular
    chars="U+0020-007F,U+00A0-00BF,U+2000-206F"
  fi
  python3 -m fontTools.subset "node_modules/geist/dist/fonts/geist-$family/$file.woff2" \
    --flavor=woff2 --unicodes="$chars" --output-file="src/app/fonts/$family.woff2"
done
