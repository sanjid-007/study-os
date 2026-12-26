---
name: studyos-sync
description: "End-to-end Prostuti/StudyOS repo workflow: scan G:\\My Drive\\Studyos (including batch folders like Part 2, Part 3) for unique newly added book photos, ingest them into two-speed story-first Markdown cards + Concepts story glossaries with double deduplication, validate and build the Next.js site, commit only content/, and push to origin/main for automatic Vercel deployment."
---

# Prostuti End-to-End Sync Workflow

Use this repository-specific skill whenever the user says they added new book pages/photos to Google Drive (`G:\My Drive\Studyos`, including batch subfolders like `Part 2`, `Part 3`, etc.) or asks to sync/update Prostuti.

## Step-by-Step Instructions

### Step 1: Scan the Google Drive Inbox (Intra-Batch Deduplicated)
1. Run `npm run inbox:scan` from the repository root (`d:\projects\study-os`).
2. Check the JSON output:
   - If `"exists": false`, tell the user to confirm Google Drive for Desktop is running and `G:\My Drive\Studyos` is mounted, then stop.
   - Note that exact byte-for-byte duplicates within the same folder (e.g., `IMG_2257 (1).JPG` vs. `IMG_2257.JPG`) are automatically filtered into `intraBatchDuplicates` and excluded from `pendingFiles`.
   - If `"pendingCount": 0`, report `"Prostuti is already up to date (0 new unique photos in G:\My Drive\Studyos)"` and stop.

### Step 2: Ingest All Pending Unique Photos (Two-Speed Story-First + Concepts Extraction)
1. Follow `.agents/skills/study-page-ingestor/SKILL.md` to ingest every unique pending image in `pendingFiles` in ordered chunks of **up to 5 consecutive images** per pass:
   - Treat sequential batch folders (`Part 2`, `Part 3`, etc.) purely as upload folders — infer `track`, `examSlug`, `subject`, etc. from the printed headers on the pages.
   - Stitch multi-page questions spanning facing pages into a single complete study card.
   - **Double Deduplication:** Skip visually duplicate photos of the same page (recording them in the manifest as `"status": "skipped"`) and never create duplicate cards for questions already in `content/`.
   - Independently solve and verify every question from first principles (never quote/critique book solutions or mention `Compact IT` / textbook names / `sourcePage`).
   - Write every card in **clear, simple, plain everyday English** across all sections using the **Two-Speed Full-Story Teacher Architecture** (never half-story / half-jargon, and always use clean `## ` headings for Acts 1–4 so Prostuti renders each as an individual collapsible dropdown!):
     1. Frontmatter `quickSummary`: **2–3 punchy plain-text lines** for the closed-by-default 2-day exam-eve accordion.
     2. `## Problem Statement` (mandatory opening section on every `written` card -- spoiler-free question prompt only).
     3. **Act 1 -- Full Real-Life Story First (Zero IT Jargon, Simple English):** Complete, unhurried everyday story playing out the full problem, how the solution works, and why alternatives fail before introducing technical acronyms.
     4. **Act 2 -- Story-to-IT Bridge Table:** Connects every element from the story cleanly to its exact IT terminology.
     5. **Act 3 -- Complete Technical Concept, Proof, Walkthrough & Why / Why Not:** Worked math proofs, line-by-line code/SQL/algorithm dry-runs, ASCII diagrams, comparison tables, and clear reasoning.
     6. **Act 4 -- Written Exam Blueprint & Exam-Ready MCQ Traps** + story-anchored 1-line `memoryHook` in frontmatter.
   - **Auto-Extract Tricky Concepts:** Extract newly encountered forgettable/high-trap terminology into `content/<track>/concepts/<track>-concept-<slug>.md` (`subject: concepts`, `itemType: concept`, `category: concept-note`, 2-line real-life story in `quickSummary`) — skipping any concept already covered.
   - Map `track` / `trackLabel` automatically using Prostuti's Subject-First govt-job taxonomy: `ict` (`ICT & Computer`), `bangla` (`Bangla`), `english` (`English`), `math` (`Mathematics`), `gk-bd` (`Bangladesh Affairs`), or `gk-intl` (`International Affairs`).
2. Update `content/.ingestion-manifest.json` with every processed/skipped image's lowercase hex `sha256` entry and updated `lastRunAt` ISO timestamp.

### Step 3: Validate, Typecheck & Build
Run all three verification commands (in Windows PowerShell 5.1, chain with `;` and check `$LASTEXITCODE`):
- `npm run validate:content`
- `npx tsc --noEmit`
- `npm run build`

If any command fails, stop and fix the issue before committing. Never commit broken cards or failing builds.

### Step 4: Commit Content Only & Push for Vercel Auto-Deploy
1. Stage **ONLY** `content/` (the new/updated `.md` study cards, new `concepts/` cards, and `content/.ingestion-manifest.json`):
   ```powershell
   git add content/
   ```
2. Verify with `git status --short` that no unrelated files are staged.
3. Commit with a concise summary message:
   ```powershell
   git commit -m "feat(content): ingest <N> unique photos (<paper/topic summary>)"
   ```
4. Push to `origin/main` so Vercel automatically builds and deploys `https://prostuti-bd.vercel.app`:
   ```powershell
   git push origin main
   ```

### Step 5: Report Results
Present a concise summary listing:
- Total unique photos processed vs. exact/semantic duplicates skipped
- Every newly created study card (`id`, title, clickable link) and newly created `Concepts` story cards
- Any high-trap cards flagged for `Mistake Vault`
- The Git commit hash pushed to `origin/main` and confirmation of live deployment at `https://prostuti-bd.vercel.app`
