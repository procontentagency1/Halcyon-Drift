# Continuing Halcyon Drift across agents

Repo [procontentagency1/Halcyon-Drift](https://github.com/procontentagency1/Halcyon-Drift/tree/visual-overhaul).
The current assignment lives in [HANDOFF](../HANDOFF.md#what-comes-next).
Communicate with Ardy in Indonesian. Write repository documentation in
English. Respect the current owner's scope before acting on historical notes.

## Start from the remote branch

For a fresh workspace use the following commands.

```sh
git clone --branch visual-overhaul https://github.com/procontentagency1/Halcyon-Drift.git
cd Halcyon-Drift
```

For an existing checkout, verify the origin and inspect local work first.

```sh
git remote get-url origin
git status --short --branch
git stash list
git fetch origin visual-overhaul
git branch -a
```

Preserve any work in progress. If another agent owns the checkout, use
a separate clone for review and coordinate before editing the same files.
On a clean checkout run the following.

```sh
git switch visual-overhaul
git pull --ff-only origin visual-overhaul
git log -3 --oneline
git rev-list --left-right --count HEAD...origin/visual-overhaul
```

Two zero counts mean local and remote match. Inspect any divergence before
continuing. Never reset someone else's work or force-push. A checkpoint
hash in an old chat is a historical control. Use the latest remote and
verify later changes against the current handoff.

## Read only what applies

1. Read [AGENTS](../AGENTS.md) and [HANDOFF](../HANDOFF.md). Claude may
   import them via [CLAUDE](../CLAUDE.md). Skip duplicates already loaded.
2. Read the [foundation guide](design/visual-foundation.md) for planned controls and deferred details. Locate the active row and review gates in the [roadmap](visual-overhaul.md#p23-coastal-architecture).
   Check [decisions](design/decisions.md#15-december-2026--visual-continuity)
   and the [reference hierarchy](design/art-direction.md#visual-reference-hierarchy).
3. Use the [technical guide](design/technical-art.md) for the relevant
   painters. Consult [the asset library](design/asset-library.md),
   [pipeline](design/asset-pipeline.md), [QA](design/visual-qa.md) and
   [rendering](rendering.md#p23-verification) for actual changes.

**Attachments are session-local.** Request the full cel-shaded harbor for
direct comparison and the portrait Wren crop for secondary detail if missing.
Recognize the outlined branch, star flag, glass roof and horizontal water
fragments. The full study may be resized. Use relative proportions.
The portrait is softer. Ignore phone UI. Never substitute lab/noon.webp.
Without the originals, continue reproducible work against recorded controls
and identify any unverified visual judgments. No screenshot or chat URL
is a permanent reference. Never publish private attachments in this repo.

## Reproduce before editing

Use the project's Playwright, Chromium and Acorn development environment.
For a fresh standard Node installation the following setup installs dev
tools outside Git. Follow the host-specific setup in AGENTS when provided.

```sh
npm install --no-save --package-lock=false
npx playwright install chromium
```

If the host already supplies dependencies, verify they resolve and the
browser launches. Use an environment-local executable override if required.
Keep machine-specific paths out of project code.

```sh
node tests/run.js 00- 43-
node tests/tools/wren-cabin.js
```

Check that the structure test includes load order. Look at tests/out/r1/day.png,
dusk.png, night.png, off.png, swap.png and the phone guide pairs. The script
overwrites the same folder on each run. Preserve it before the next pass.

```sh
baseline=$(mktemp -d)
cp -R tests/out/r1 "$baseline/"
echo "$baseline"
```

For the Wren window run `node tests/tools/wren.js` and, on an idle host,
`node tests/tools/wren.js --bench`. For the playable control run
`node tests/tools/visual.js before` and again with `after`. Keep lab and
voyage framing separate. R1 is a static composition study.
Browser simulation cannot establish physical Android performance.

## Deliver a checkpoint

- Work one approved stage at a time. Capture, inspect, compare, identify
  specific flaws, revise and recapture. Show PNGs directly. The generated
  offline HTML is optional. Ardy can give text feedback without an editor.
- Run targeted tests for changed areas and `npm run test:perf` after visual
  changes. Run the full suite at completed milestones and before release.
  Report failures, missing dependencies, skipped checks and device gaps.
- Update the owning design or technical document, roadmap, HANDOFF and
  changelog. Record stage, last code revision, observed results, unresolved
  risks, next action and approval boundaries. Keep local outputs untracked.
- Check `git status --short --branch`, stage specific paths, review
  `git diff --cached` and run `git diff --cached --check`. Commit in English.
  Push tested work with `git push origin visual-overhaul` and verify the
  remote hash with `git ls-remote origin refs/heads/visual-overhaul`.
  If credentials are unavailable, report exactly what remains local.
- Keep main untouched. Show R5 in context. Stop at R9 for explicit owner
  acceptance before other rooms. F is the isolated preview gate.
