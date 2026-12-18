---
name: studyos-sync
description: "End-to-end StudyOS repo workflow: scan G:\\My Drive\\Studyos for newly added book photos, ingest them into StudyOS Markdown cards using layman-first active-recall rules, validate and build the Next.js site, commit only the new content and manifest, and push to origin/main for automatic Vercel deployment. Use whenever the user says they added new pages/photos or asks to sync StudyOS."
---

# StudyOS End-to-End Sync Workflow

Use this repository-specific skill whenever the user says they added new book pages/photos to Google Drive (`G:\My Drive\Studyos`) or asks to sync/update StudyOS.

## Step-by-Step Instructions

### Step 1: Scan the Google Drive Inbox
1. Run `npm run inbox:scan` from the repository root (`d:\projects\study-os`).
2. Check the JSON output:
   - If `"exists": false`, tell the user to confirm Google Drive for Desktop is running and `G:\My Drive\Studyos` is mounted, then stop.
   - If `"pendingCount": 0`, report `"StudyOS is already up to date (0 new photos in G:\My Drive\Studyos)"` and stop.

### Step 2: Ingest All Pending Photos (Layman-First Active Recall)
1. Follow `.agents/skills/study-page-ingestor/SKILL.md` to ingest every pending image in `pendingFiles` in ordered chunks of **up to 5 consecutive images** per pass:
   - Stitch multi-page questions spanning facing pages into a single complete study card.
   - Independently solve and verify every question from first principles (use printed solutions only as an internal sanity check; never showcase or critique book answers).
   - Write every card using the zero-prerequisite, real-world analogy 6-part teaching structure:
     1. `## Problem Statement` (mandatory opening section on every `written` card -- spoiler-free question prompt only, so click-to-reveal hides the solution cleanly)
     2. Plain-English Story Analogy (mandatory for every major concept and every sub-part of a multi-part question BEFORE formal definitions/formulas/code -- always explain like a vivid everyday mini-story mapping every technical acronym to a concrete real-world scene)
     3. Step-by-Step Verified Solution (worked example / small-number dry run / ASCII diagram / clean code or SQL)
     4. Core Concept & Comparison Table (when contrasting 2+ mechanisms or trade-offs)
     5. Written Exam Angle & Exam-Ready MCQ Traps (exact diagrams/keywords/formulas to score full marks + high-frequency traps)
     6. Punchy 1-2 sentence analogy-anchored `memoryHook` in frontmatter
   - Strictly forbid `Compact IT`, any textbook/publisher name, or `sourcePage` anywhere in frontmatter or body.
   - Map `track` / `trackLabel` automatically using Prostuti's Subject-First govt-job taxonomy: `ict` (`ICT & Computer`), `bangla` (`Bangla`), `english` (`English`), `math` (`Mathematics`), `gk-bd` (`Bangladesh Affairs`), or `gk-intl` (`International Affairs`), storing files under `content/<track>/...`.
   - Keep `hasErrata: false` (omit `errataNote`), set `inMistakeVault: true` only on genuinely tricky/high-trap concepts, and use clean UTF-8/ASCII punctuation (zero mojibake).
2. Update `content/.ingestion-manifest.json` with every processed image's lowercase hex `sha256` entry and updated `lastRunAt` ISO timestamp.

### Step 3: Validate, Typecheck & Build
Run all three verification commands (in Windows PowerShell 5.1, chain with `;` and check `$LASTEXITCODE`):
- `npm run validate:content`
- `npx tsc --noEmit`
- `npm run build`

If any command fails, stop and fix the issue before committing. Never commit broken cards or failing builds.

### Step 4: Commit Content Only & Push for Vercel Auto-Deploy
1. Stage **ONLY** `content/` (the new/updated `.md` study cards and `content/.ingestion-manifest.json`):
   ```powershell
   git add content/
   ```
2. Verify with `git status --short` that no unrelated files are staged.
3. Commit with a concise summary message:
   ```powershell
   git commit -m "feat(content): ingest <N> new photos (<paper/topic summary>)"
   ```
4. Push to `origin/main` so Vercel automatically builds and deploys the updated site (`https://prostuti-bd.vercel.app`):
   ```powershell
   git push origin main
   ```

### Step 5: Report Results
Present a concise summary listing:
- Every newly created (or updated) study card (`id`, title, and clickable file path)
- Any high-trap cards flagged for `Mistake Vault`
- The Git commit hash pushed to `origin/main`
- Confirmation that Vercel auto-deploy was triggered for `https://prostuti-bd.vercel.app`
