#!/usr/bin/env bash
# Tags a new version of this repository after a green CI run on main (the Release workflow; owner's decision,
# 2026-12-19). Usage: tools/release.sh <sha CI tested>, run in a full clone of main with its tags.
#
# - `version` in package.json greater than the newest v* tag: the commit is tagged v<version> as it is (the owner
#   raised the middle or the first part, or any part by hand).
# - Otherwise, if knowledge/, src/ or tools/ changed since the newest tag, the last part of the version is raised in
#   a commit of its own on top, and that commit is tagged.
# - Otherwise nothing happens.
# It does nothing when main has moved past the tested commit: the newer push gets its own run.
set -euo pipefail

tested="${1:?usage: tools/release.sh <tested sha>}"
remote="${RELEASE_REMOTE:-origin}"

if [ "$(git rev-parse HEAD)" != "$(git rev-parse "${tested}^{commit}")" ]; then
  echo "main has moved past ${tested}; the newer commit gets its own release run."
  exit 0
fi

version="$(node -p 'require("./package.json").version')"
last="$(git tag --list 'v[0-9]*' | sed 's/^v//' | sort -V | tail -1)"
if [ -z "$last" ]; then
  echo "No v* tag to compare with; tag the first version by hand." >&2
  exit 1
fi
newest="$(printf '%s\n%s\n' "$last" "$version" | sort -V | tail -1)"

if [ "$version" != "$last" ] && [ "$newest" = "$version" ]; then
  next="$version"
  bump=no
elif git diff --quiet "v${last}" HEAD -- knowledge src tools ':!tools/release.sh'; then
  echo "Nothing consumers take changed since v${last}."
  exit 0
else
  IFS=. read -r major minor patch <<<"$newest"
  next="${major}.${minor}.$((patch + 1))"
  bump=yes
fi

if git rev-parse -q --verify "refs/tags/v${next}" >/dev/null; then
  echo "v${next} already exists." >&2
  exit 1
fi

git config user.name "predok-commons[bot]"
git config user.email "support@predok.ai"

if [ "$bump" = yes ]; then
  node -e '
    const fs = require("fs");
    const text = fs.readFileSync("package.json", "utf8");
    fs.writeFileSync("package.json", text.replace(/("version":\s*")[^"]*(")/, `$1${process.argv[1]}$2`));
  ' "$next"
  git add package.json
  git commit -q -m "Version ${next}" -m "Released by the Release workflow after a green CI run on ${tested}."
fi

git tag "v${next}"
if [ "$bump" = yes ]; then
  git push --atomic "$remote" HEAD:refs/heads/main "refs/tags/v${next}"
else
  git push "$remote" "refs/tags/v${next}"
fi
echo "Released v${next}."
