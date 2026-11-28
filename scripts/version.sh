#!/usr/bin/env bash
# The version merging a pull request releases, from its release label (doc-6, lume-tokens labels).
# Usage: version.sh <labels, comma-separated> [<latest tag>]
# Prints "bump=<major|minor|patch|no-release>" and "version=<x.y.z>", empty when nothing is released.
set -euo pipefail

labels=${1-}
latest=${2:-}

bumps=()
IFS=, read -ra names <<<"$labels"
for name in "${names[@]+"${names[@]}"}"; do
  case $name in major | minor | patch | no-release) bumps+=("$name") ;; esac
done
if ((${#bumps[@]} != 1)); then
  echo "needs exactly one of the labels major, minor, patch, no-release; has ${#bumps[@]}" >&2
  exit 1
fi
bump=${bumps[0]}

if [[ $bump == no-release ]]; then
  version=
elif [[ -z $latest ]]; then
  version=0.1.0
else
  [[ $latest =~ ^v([0-9]+)\.([0-9]+)\.([0-9]+)$ ]] || { echo "not a version tag: $latest" >&2; exit 1; }
  major=${BASH_REMATCH[1]} minor=${BASH_REMATCH[2]} patch=${BASH_REMATCH[3]}
  case $bump in
    major) version=$((major + 1)).0.0 ;;
    minor) version=$major.$((minor + 1)).0 ;;
    patch) version=$major.$minor.$((patch + 1)) ;;
  esac
fi

printf 'bump=%s\nversion=%s\n' "$bump" "$version"
