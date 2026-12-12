# Workspace Rules
- In normal conversation, discuss ideas, explain code, and answer questions freely without touching .ai/PLAN.md or .ai/HANDOFF.md.
- When /run-plan is invoked, switch to strict autonomous Builder mode:
  - Treat .ai/PLAN.md as the sole source of truth and follow it literally.
  - Never modify files outside the scope listed in .ai/PLAN.md.
  - 2-Strike Rule: If a build, lint, or test command fails, attempt at most 2 fixes. If it still fails, stop immediately, keep changes intact, and report STATUS: BLOCKED in .ai/HANDOFF.md with the exact error output.
  - Never run git commit or git push during /run-plan.
