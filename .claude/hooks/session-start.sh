#!/bin/sh
# Prints where the work stands when a Claude Code session starts.
# It only reads. It changes nothing and always exits 0.

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

echo "== STATE.md =="
cat STATE.md 2>/dev/null || echo "No STATE.md yet."

echo
echo "== git status =="
git status --short --branch 2>/dev/null || echo "Not a git repository."

echo
echo "== Recent commits =="
git log --oneline -5 2>/dev/null || echo "No commits yet."

exit 0
