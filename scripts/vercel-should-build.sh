#!/usr/bin/env bash
# Vercel Ignored Build Step: exit 0 = skip deployment, exit 1 = build.
# https://vercel.com/docs/project-configuration#ignorecommand

set -u

if [ -n "${VERCEL_GIT_PULL_REQUEST_ID:-}" ]; then
  echo "Skipping Vercel build: pull request preview (only develop/main pushes deploy)."
  exit 0
fi

case "${VERCEL_GIT_COMMIT_REF:-}" in
  main)
    echo "Building Vercel deployment: production (main)."
    exit 1
    ;;
  develop)
    echo "Building Vercel deployment: staging preview (develop)."
    exit 1
    ;;
  *)
    echo "Skipping Vercel build: branch ${VERCEL_GIT_COMMIT_REF:-unknown} (only main and develop deploy)."
    exit 0
    ;;
esac