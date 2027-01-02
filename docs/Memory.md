# Memory

Running log of decisions, changes and open questions. Newest entries first. Update after every task.

## 2027-01-02 (night, last): the 2x dive passes on an equal scroll: ready to merge
**Decision (Vedii):** re-run with both builds scrolling the same 900px (`#work - 900` to `#work`). Local production builds, 1440x900 at 2x, 6 rounds, quiet machine, on mains, none discarded (`exp-same900.jsonl`, runner `exp/exp4.js`).

| Build | Median dive fps | By round, against the branch |
|---|---|---|
| Branch (`base`) | 45.4 | |
| `main` | 42.95 | -3.3, -3.0, -1.3, -1.9, -3.0, -1.0 |

The branch is **2.45 fps faster** than `main` (median by round). The 6 to 6.6 fps gap came from the test: `main`'s window ran on into its solid gallery, where the pond pauses. Earlier "2x dive too slow" and "not ready" entries are superseded. The 1x dive passed even with that flaw, which favoured `main`.
**Verdict: ready to merge.** Not merged (needs Vedii's say-so). Still untested: real phones, Safari, Firefox.
**For later dive tests:** scroll both builds the same distance.

## 2027-01-02 (night): step order and gallery CSS ruled out; the dive test compares different scrolls
Local production builds, 1440x900 at 2x (the canvas renders at 1.5), 6 rounds, quiet machine, on mains, no round discarded. Rows in `~/pond-frames/work-grains-step2/`. Vedii had allowed stopping 400279 and 405372 too (done).

**Step order** (`exp-steps-5.jsonl`):

| Build | Median dive fps | Step at dive start → logged during the dive (grains, dpr) |
|---|---|---|
| `base` (branch) | 45.9 | 0 (all, 1.5) → 1 (0.6, 1.5) |
| `c` (branch, main's order) | 45.4 | 0 → 1 (all, 1.2) |
| `main` | 52.05 | 0 → 1 (all, 1.2) |
| `bfix` (branch, no steps) | 45.7 | 0 throughout |
| `mfix` (main, no steps) | 50.7 | 0 throughout |

The time of the step inside the dive wasn't recorded. `c` is no faster than `base` (6.3 behind `main` by round), so the order is not the cause. `bfix` is 5.0 behind `mfix` by medians (4.85 by round): that met Vedii's first wording ("within 5 fps") only at the margin, and was not used because `c` shows the order changes nothing.

**Gallery CSS** (`exp-css.jsonl`; `exp/css`: the branch's gallery kept in layout but `visibility: hidden`): `base` 45.55, `css` 45.55 (median by round 0.0), `main` 51.85. Painting the gallery is not the cause.

**Found: the dive number isn't like for like.** The runner scrolls from `#work - 900` to `#work-1` in 3s. Branch: 900px (`#work-1` = `#work` = 2880). `main`: 2351px (`#work-1` = 4331), reaching its opaque `data-cover` gallery, where the pond pauses (`main`'s `Work.tsx`, `host.ts`). So part of `main`'s window is probably frames with no 3D drawn, and its dive takes under half the window. How much of the ~6 fps this explains is **not measured**. It affects every earlier dive comparison with `main`, 1x included. Same-path comparisons (`base`, `c`, `css`) still hold.

**Verdict:** not yet "ready to merge". No site code changed.
**Open question (Vedii):** re-run with both builds scrolling the same 900px (`#work - 900` to `#work`), about 10 minutes?

## 2027-01-02 (later): step-order test stopped on battery; still no dive numbers
**Vedii allowed** stopping three leftover headless Chrome processes (397980, 400279, 405372) if each was unchanged and idle for a minute. Only 397980 was (blank page); it and its children were stopped. 400279 and 405372 used 11 to 13% of a core each and were left running; both showed an "All In" page, so calling all three "Chroma Lab work" was wrong.
**Test:** started once, stopped on its first check because the laptop was on battery. Not queued again. Nothing measured; not ready to merge. The gallery CSS experiment did not run (it depends on this result).
**Next:** laptop on mains, close the two remaining headless browsers and Chrome, then in `~/pond-frames/work-grains-step2/exp`: `systemd-inhibit --what=sleep:idle:handle-lid-switch node exp2.js ../exp-steps-5.jsonl`.

## 2027-01-02: step-order test still not run; Motion.md slow-device rule corrected
**Decision (Vedii):** if the step order explains the 2x dive gap (`c` close to `main`, or `bfix` within 5 fps of `mfix`), keep "grains first" and accept the slower 2x dive for the sharper picture: ready to merge. If not, run one more experiment (the new gallery CSS), report and stop; no site code changes.
**Test not run, no dive numbers:** first on battery, then three headless Chrome processes left from another project's session stayed open for over 3 hours, so the runner never got a quiet machine. Nothing measured, so the PR is still not ready to merge.
**Changed:** `Motion.md` "Rules of the scene" said resolution drops first; it now matches `STEPS` (grains first, then resolution).
**Next:** close the leftover browsers, laptop on mains, then in `~/pond-frames/work-grains-step2/exp`: `systemd-inhibit --what=sleep:idle:handle-lid-switch node exp2.js ../exp-steps-4.jsonl`.

## 2027-01-01 (late night): 2x dive gap is real; cause not yet proven (not ready to merge)
**Vercel toolbar ruled out.** Preview `d1c8951`, toolbar blocked (requested once a load, nothing received), six 1440x900 2x pairs on a quiet machine: median gap by pair **6.6 fps** (5.9 to 8.0), over the 5 fps limit. Five pairs count: one `main` load stalled downloading the worker (no 3D). Rows: `~/pond-frames/work-grains-step2/dive2x-notoolbar-2027-01-01.jsonl`.

**Local production builds, 2x dive, 6 rounds** (`exp-dive2x-2027-01-01.jsonl`, same folder):

| Build | Median dive fps | Against the branch, by round |
|---|---|---|
| branch, unchanged | 45.3 | |
| stem fade off | 45.3 | 0.0 |
| grains not formed into the picture until the pin (still drawn) | 45.9 | +0.7 |
| `main` | 51.7 | +6.5 |

So the gap shows locally, and **neither the stem fade nor the picture grains causes it**.

- **Next suspect, from reading the code, not measured:** the slow-device steps in `pond.worker.ts`. `main` lowers resolution first (`[1, 0.8, 0.6]`); the branch drops grains first and keeps full resolution (`STEPS`). The 2x opening is about 29 fps on both, so the order may decide how many pixels the dive draws.
- **Test ready, not run:** the laptop went onto battery at 23:37:58, before the first load. Builds in `~/pond-frames/work-grains-step2/exp/` (`base`, `c` = branch with `main`'s order, `main`, `bfix` and `mfix` = stepping off), each logging its steps; runner `exp/exp2.js`.
- No site code changed or committed. Not checked: a real phone.

## 2027-01-01 (night): dive re-run and 2x loads: not ready to merge
Replaces the two "not ready / waiting" entries below. Preview `d1c8951` against main, 1440x900, real GPU, quiet machine (2 clean minutes first; no pair discarded). Rows: `~/pond-frames/work-grains-step2/dive12-2027-01-01.jsonl`.

**Dive, 12 pairs (order swapped each pair):** median fps preview **51.7**, main **55.9**; median gap between pairs **4.3 fps** (3.0 to 4.9, slower in all 12). Within the 5 fps limit.

| 2x, 6 loads each | preview | main |
|---|---|---|
| 3D shown | 6/6 | 6/6 |
| First frame, median (slowest) | 1462ms (2073) | 1586ms (1774) |
| Opening fps, median | 29.0 | 29.2 |
| Dive fps, median | **46.2** | **51.9** |
| Selected Work fps, median | 59.6 | 59.8 |

- "Clearly slower" was set before the run as more than 5 fps behind. The 2x dive is 5.7 behind (6.0 median by pair, all 6 pairs 5.6 to 6.6). Opening, work and first frame match main.
- **Likely cause, not confirmed:** drawing this PR adds during the dive (the stem fade shader, the grain picture forming). Not split. One other difference: every preview load asked for the Vercel toolbar (`vercel.live`), main never did, so part of the gap may be that.
- The opening is about 29 fps at 2x on **both** builds.
- No code changed. Not checked: a real phone.

## 2027-01-01 (later): follow-up load test waiting; the three slow loads
**Not run:** the 12-pair 1440x900 dive re-run and the six 2x loads. Another session's headless test (`node fling2.mjs`) was running.
**Slow first frames in the stopped run** (preview 12.1s, 390x844 dark; preview 15.9s, 1280x720 light; main 16.8s, 1024x700 dark): **the log does not show the cause.** None logged a pond error or a retry, and their frame rates were normal. The log has only the total time to the first 3D frame, no network or build-step timings.

## 2027-01-01: Load test of `d1c8951` against main (stopped early, not ready to merge)
**Stopped** at 21:40:49 by the watcher: a Chrome window opened (a support.claude.com page). 58 of 66 pairs complete; none of the six 1440x900 2x loads ran. Log: `~/pond-frames/work-grains-step2/load60-2027-01-01-stopped.log`.

| 58 loads each | preview | main |
|---|---|---|
| 3D shown | 58 | 58 |
| First frame, median | 1553ms | 1554ms |
| First frame, slowest (next) | 15932ms (12097) | 16822ms (4314) |

Median fps, preview / main (opening, dive, Selected Work; 8 or 9 loads a size):

| Size | Opening | Dive | Work |
|---|---|---|---|
| 1440x900 | 50 / 49 | **51 / 55** | 60 / 60 |
| 1280x720 | 58 / 58 | 56 / 57 | 60 / 60 |
| 1024x700 | 59 / 60 | 58 / 59 | 60 / 60 |
| 390x844 | 58 / 60 | 55 / 58 | 60 / 60 |
| 412x732 | 58 / 59 | 54 / 56 | 60 / 60 |
| 393x659 | 58 / 58 | 58 / 58 | 60 / 60 |
| 390x664 | 58 / 59 | 58 / 58 | 60 / 60 |

- The dive at 1440x900 was lower than main in 7 of 9 pairs. Not confirmed by a re-run (stopped), cause not looked into. 390x844 is slightly lower too.
- One preview load (393x659 dark) stalled downloading the worker and recovered on the retry. Main logged one lost context.
- Low single results appear on both builds in the later pairs; another session's headless test started at 21:39:56.

## 2027-01-01: Stems fade around the gallery picture (`work-grains`, PR #14)
**Problem:** on phones the main lotus's stem ran through the grain lotus between projects; thinner stems crossed the frame at both sizes.
**Change:** the stem material fades out inside one area covering every project's picture plus the frame (`depths.ts`, `scene.ts`, `picture.ts`), by the stop and the box only, so it reverses. Stems elsewhere are unchanged. During the dive, before the gallery pins, they still cross the forming picture.
**Checked:** lint, build; 390x664 and 1440x900, both themes, at rest and mid-change, forwards and back (differences are a few drifting specks; the first position also differs by sub-pixel text placement). Not checked: a real phone.

## 2026-12-31: grain gallery, step 2 (same branch and draft pull request, not merged)
**Built:** all five projects in the gallery; "More work" grid for a sixth onwards (tried with a temporary one, then removed); `FEATURED` in `content/work.ts` is the one number; old gallery, its CSS, the "All projects" list and `AlponaRing` removed.
**Phones (all five):** the gallery pins at 390x664, 393x659, 412x732 and 390x844. Smaller screens get plain cards: 375x667 is 11px too tall (Assay, Finora), 360x640 31px, 375x548 130px. On the shortest four most cards leave "What I built" to the case study.
**Checked (localhost, production build):** images within 1px; text at least 5.2:1; forward and back differ by 0.6 at most; jumps play no project in between; nothing moves on a resize with the same `100svh`; links, keyboard, deep links, reduced motion, no WebGL, a blocked cover, the 3D failing mid-change.
**Fixed after review:** the lotus's bottom petals were thinner (a float hash; now an integer hash); a real resize could leave the reader part-way into a change (now put back on the same project and point; turning a phone to landscape and back keeps the project); on short phones the grains' box could reach the text between a full and a 75% picture.
**Rechecked after those, all seven sizes, both themes:** alignment, contrast, reversal, links, keyboard, give-up, deep links, fast and backward scrolling.
**Not done:** the 60-load test (laptop on battery, Chrome open). Script: `~/pond-frames/work-grains-step2/load60.js`. Frame rates on the final build against `main` are part of it.
**Open:** a real phone, Safari, Firefox; merge.

## 2026-12-31: the lotus is made of grains (branch `work-grains`, draft pull request, not merged)
**Change (Vedii):** the change between projects fades to the palette before anything moves, and passes through a round, symmetrical lotus of separate grains with a clear centre. Checked: forward and back differ by 0.6 at most (mean pixel value); images still line up within 1px.
**Decisions (Vedii):** Finora uses the proposed short text; short phones keep the grain gallery.

## 2026-12-29 (later): step 1 fixes (Vedii's five points; same branch and draft pull request)
**Bug:** a `//` comment inside the shader string hid `fly=sin(g*3.14159);`, so no grain flew in an arc anywhere. Comments for that shader now live above it. From My Story to Contact the grains match `main` again.
**Frame:** a thin line, even scallops, a five-petal lotus at each corner, spaced by index (the old one was placed by a float hash, which clumped).
**Change:** a curved sweep through a two-ringed lotus swirl, inside the picture's box, a function of scroll alone (reverses exactly; a jump back runs it backwards).
**Text:** "What I built" always shows: Stack goes, then the short version (`builtShort`, Aptly's in Vedii's words), then a smaller picture; a screen still too short gets plain stacked cards (390x664 does; 390x740 pins). Finora's short version is proposed, not committed. Assay keeps `cover.webp`.
**Short phones:** 390x664 is about what a common iPhone shows in Safari with its bars, and the pin is sized in `svh`, so many phones probably get plain cards and no grain gallery. Vedii to decide.
**Measured:** 1x: 60fps in Work, dive 52 to 59 (`main` 51 to 58). 2x: 60fps in Work after the automatic steps. 2x dive on a quiet machine: 1440x900 44 to 48 (`main` 46 to 48), 1280x720 47 to 49 (`main` 46 to 49); 1440x900 reached step 2 (fewer grains, resolution 0.8) in 3 of 4 dives, `main` in 1 of 4. After the last swirl tuning the machine was busier and both builds read lower (1440 dive 35 to 39, `main` 38 to 40; 1280 41 to 43, `main` 44 to 49). Text at least 4.99:1; images line up within 1px.
**Open:** Finora's short text; whether plain cards on very short phones is acceptable; real phone, Safari, Firefox not tried.

## 2026-12-29: grain gallery, step 1 (branch `work-grains`, draft pull request, not merged)
**Built:** Assay and Aptly form in grains over their HTML images in one pinned track (`--per` 150svh: 0.9 resting, 0.6 changing); the other three are plain cards below. Behaviour in `Motion.md`.
**Changed from the approved plan:** one shared pinned track, not a section per project (with 0.6 screens to change, per-project pins would move the image mid-swap). The grain balance and floating covers are already gone; `WorkGallery.tsx`, its CSS and `SelectedWork.tsx` are unused and go in step 2.
**Fit (all five, tried):** everything at 1440x900; Finora drops Stack at 1280x720; Aptly and Finora at 1024x700; at 390x844 Assay, Veyra, Luma drop Stack, Aptly and Finora also "What I built".
**Measured (localhost, Intel integrated graphics, mains):** images line up within 1px at 4 sizes, 2 themes, DPR 1/1.5/2; Selected Work 60fps at 1x and 2x; first 3D frame 0.87s, same as `main`; text at least 4.86:1.
**Quality steps (same on `main` in the opening and dive):** none at 1x, at 1024 2x (once in one of two runs) or at 390 2x. 1280 2x: fewer grains (step 1) by Selected Work. 1440 2x: step 2 (fewer grains, resolution 0.8), after the opening (41 to 46fps) and dive (42 to 49fps). Dive fps: 1x 52 to 60, 2x 44 to 58; `main` 50 to 58 and 42 to 55.
**Fixed after review:** giving up the 3D kept Assay on screen whatever the reader was on (`.gw-from` added to `pondOff`); the heading's patch swept across the picture on the way in (the bar now fades in at the pin, `--enter`).
**Open:** Vedii picks Assay's picture (`cover.webp` or `valuation.webp`); no project has a status, so none shows; a real phone, Safari and Firefox not tried. `.next/cache/images` held the old Aptly cover locally (cleared); production was current.

## 2026-12-29: 200 cold production loads to catch the missing 3D (no code changed)
**Setup:** 1440x900, a fresh headless browser per load, one at a time, mains, 16 minutes.
**Result:** 200 of 200 showed the 3D; no failed scripts, retries or `data-pond-error`. Page scripts had all arrived by 1.7s at worst; the 3D was on by 3.1s (median 1.6s).
**Conclusion:** cause still unknown. The "12s timer gave up" idea is neither confirmed nor ruled out.
**Next:** once PR #13 is live, a failure of that kind names itself.

## 2026-12-29: the silent case is now marked (branch `pond-start`)
**Change:** when the 12s timer in `pond-script.ts` gives up, it sets `data-pond-error="page scripts not started"`. Before, it left no trace.
**Open:** why the 3D sometimes never starts on production.

## 2026-12-29: PR #12 merged; the slow start of My Story (no code changed)
**Merged and live:** PR #12 (new Aptly and Blub links, card renamed to Blub). The entries below that call it open are out of date.
**1440x900, start of My Story, headless Chrome, Intel integrated graphics, mains:** 60fps on a quiet machine. About 9ms a frame with no frame cap (6.4ms with no 3D draws; the GPU timer gives grains 1.0ms, lotuses and stems 1.7ms, the rest 0.5ms). Quarter the pixels saves about 1ms. 12 busy CPU cores: still 60fps. Two more browsers drawing 3D: 53fps.
**Conclusion:** the 36 to 45fps seen earlier is most likely other apps sharing the graphics chip; that exact figure was not reproduced.
**Open:** check in a visible browser with other apps closed; the 2 production loads without 3D.

## 2026-12-29: 60 cold loads of production (after PR #10 and #11)
**Setup:** mains power, but Chrome and the Claude desktop app open; 1440x900, 1280x720, 1024x700, 390x844, both themes.
**3D:** 58 of 60; no retries. (Page script errors were not checked: the test counted only its own failures.) The 2 without it (both 1440x900) never started a worker and had no `data-pond-error`: cause unknown.
**First 3D frame:** median 2.14s, slowest 5.35s.
**Frame rate (median, opening / dive):** 1440x900 37/40, 1280x720 45/46, 1024x700 50/51, 390x844 60/59.
**Open:** reproduce the 2 failures; rerun timings with other apps closed.

## 2026-12-29: new versions of Aptly and Pengu (branch `project-links`, pull request open, not merged)
**Merged earlier today:** PR #10 and PR #11 are in `main` and live.
**Changes:** new GitHub and live links for both; Aptly's `built`, stack, decisions and architecture corrected against the `aptly-next` code (still drafts to confirm); new screenshots, alt text and Pengu poster. The running pet's iframe is now 3:4, because at 16:10 the game's panel and buttons hid the penguin. Sandbox unchanged. "Used in" lines unchanged.
**Seen:** the pet doesn't slow the pond (compared at the same spot, pet off and on). The start of My Story at 1440x900 runs at 36 to 45fps with or without it.
**Renamed (Vedii):** the card, button, alt text and iframe title say "Blub", not "Pengu"; file and component names keep "pengu".
**Open:** Aptly's tagline is from the old README.

## 2026-12-29 (later): header, preview check, trial merge (PR #10, not merged)
**Changes:** the header stays clear over the landing until the dive (a soft fade behind the menu; menu contrast measured at 6.7:1 or better).
**HTML name on some loads:** expected. When frames run slow at the finished view (seen only at 1440x900, on battery), the worker drops the canvas to 80% and hands the name back to the `h1`, which sits on the same pixels.
**Trial merge with #11:** conflicts in `pond.css` (keep this branch's `.pond-intro` patch over #11's landing patch) and this file (keep both entries). The merged copy passed lint and build; landing, My Story and Contact looked right. Not pushed.
**Open:** time 30 loads plugged in with other apps closed.

## 2026-12-29: scroll-driven opening and rounder petals (branch `lotus-landing`, PR #10, not merged)
**Decisions (Vedii):** the opening follows the scroll instead of playing; rounder petal tips on every lotus; plain page if the 3D code hasn't started after 12s; fewer grains over the lotus on phones. Earlier merge instruction withdrawn.
**Changes:** stop -1 to 0 is the opening (`flight.ts` `opening()`, the clock is gone); `.pond-open` marker and `--open` length; `window.pondOff` in `pond-script.ts` (one way to the plain page, also used by `host.ts`); separate petal outlines for open and bud; other lotuses, pads and stems wait in the fog while the bud is shut; grains thinned on narrow screens.
**Also:** the worker's own download now stalls out after 5.5s (was 12s), so a hung one reaches the plain page in about 12s; on a very slow link a working download could be cut off. Jumps past the dive skip the catch-up pace.
**Open:** thin blades where inner petals cut through each other near the centre (flattening the cup made it worse; fixing it means re-posing the layers). Header turns solid at first scroll, over the finished view.
**Fixed:** a comment added on 2026-12-28 had swallowed the line that tints the backs of petals (commit 83d571f).
**Not checked:** real phones and touch, Safari, Firefox, screen reader, keyboard, Lighthouse.

## 2026-12-28: Fixes from Vedii's recording of the preview (PR #10)
- **Slow start:** on the recorded preview the biggest slice was compiling the bud's shaders (about 1.1s of a 2.75s median to the first frame), then downloading the worker's code. The bud now compiles only its screen shaders, together. The download chain is unchanged.
- **Name flash:** its letters are inlined as a 1.8KB font (`pond.css`), cut with `pyftsubset` (fonttools, from a throwaway environment; not a project dependency).
- **Bud:** a smooth closed shell as a morph target; stamens grow as it opens; petals open per layer, not one by one. The open flower is unchanged.
- **Dive:** gold narrowed to `t` 0.40 to 0.60, with petals and grains in it. More of the grains re-forming into the balance is now seen, which is busy on a phone.
- **Intro text:** its patch is sized from the text, so it holds on short screens such as 960x600.
- **Host chunk:** `host.ts` is now a static import of `Pond.tsx`. Its own download was where the slowest preview runs waited, and it hung once with no way to retry.
- **Hard edges:** separate branch from `main`.

## 2026-12-28: The lotus landing (branch `lotus-landing`, pull request open, not merged)
- **Decisions (Vedii):** one continuous 3D opening; the name large and centred; new canvas and worker on retry; a time limit on shader compiles too; numbers reported as they are, the opening not cut to hit a target.
- **Built:** see `Motion.md`, "The pond". Also removed the unused images in `tmp/` (their own commit).
- **The missing 3D:** reproduced on the live site, 1 of 60 loads: the request for the worker's script never finished and raised no error, so the page waited for ever. Why the request hangs is not known, so this is **not called fixed**: the 12s limit and retry cover it. Tested with a simulated hang (once: 3D after about 19s; twice: plain page after about 25s).
- **Choices made while building (check):** the landing and opener text fade out while the gold fills the view (an exception to a rule in `Rules.md`); the 3D name takes over only at full screen resolution, so most phones keep the HTML name.
- **Measured:** `Motion.md`, "The lotus landing". 30 of 30 fresh local loads showed the 3D, both on mains and on battery.
- **Open:** bud over 1.5s on battery (mains not timed on the final build); opening 42 to 54fps on battery, with hitches while stage two compiles; a hung `host.ts` download falls back to the plain page without recovering; live-site rate with this change unmeasured.
- **Not checked:** real phones, Safari, Firefox, a screen reader, Lighthouse.

## 2026-12-28: Soft ends on the pond's text patches (branch `pond-soft-edges`)
- **Problem:** the patches behind the text ended solid at the edge of their pinned screen, so they sliced the lotus and alpona as a section slid away.
- **Fix (`pond.css`):** bottom patches carry on below the screen and fade there; top ones fade in under the header; the footer has a short fade above it on wide screens, and the Creative Lab cover one below it.

## 2026-12-28: The pond, 7 of 7: switched on, old intro removed
- **Live from this change:** the pond replaces the loading page, pearl, portrait burst, hero photo, golden vine and stack cards. The build switch is gone; `app/page.tsx` is the new page.
- **Removed:** the old intro, 3D lotus, Hero, My Story, Tech Stack and Contact components, their drawings and about 700 lines of CSS, Bodoni Moda and the Cormorant webfonts. All in git before this change.
- **Kept on purpose:** the static Cormorant TTF (Open Graph image), the deferred letter ornaments, and Vedii's landscape photo in `public/images/` (no page uses it now; Vedii decides).
- **Checked on the final build:** all 33 links of the old page; five case studies, Escape and focus; Creative Lab; deep links; 49 keyboard stops; theme change, also clicked quickly; reduced motion (still); no JS, no WebGL and a blocked 3D download (plain page); resizing and rotating; text contrast on rendered pixels at 375 to 1920px in both themes; layout shift 0.
- **Smoothness on Vedii's laptop (integrated graphics):** 60 frames a second at most stops; the landing (16.7 to 20.7ms mean) and Contact (16.7 to 18.5ms) still skip a few. The resolution now also steps down when frames are often skipped, not only when they are slow.
- **If the 3D stops while someone is further down the page,** the plain page is shorter, so `host.ts` keeps them at the section they were reading, and finishes a direct link such as `#story`. Tested at 1440 and 390px with no WebGL and with a simulated failure at each section.
- **Lighthouse mobile:** accessibility, best practices and SEO 100. Performance with the 3D running 83, 89, 93, 97, 98 (median 93; the page before: 91, 94, 97); without it 96, 100, 100. Runs vary with the laptop's load.
- **Fixed on the way, found by Lighthouse:** on a device without graphics support the landing's text jumped when the 3D gave up (layout shift 1.0). The landing now keeps its frame in every state. The 3D's words are drawn one per task, so they don't hold up the page.
- **Not checked:** real phones, Safari, Firefox, a screen reader.

## 2026-12-28: The pond, 6 of 7: Tech Stack and Contact (switched off)
- **Built:** the tools hang on marigold garlands, one per group; the list itself stays real text for screen readers, and the "used in" lines are kept. Contact closes on the alpona seen from above, with the same email, copy button and links.
- **Phones:** garlands take two rows, framed to the screen's height; the "used in" lines follow below them.
- **Text over the 3D:** measured on rendered pixels at 375, 390, 820, 1024 and 1440 px, both themes: 4.5:1 or better, 3:1 for large text.

## 2026-12-28: The pond, 5 of 7: My Story (switched off)
- **Built:** each chapter is a pinned stop: grains write its date, and its lotus is further open each time (bud, half open, full bloom). The portrait moves here from the hero. Every fact, link and certificate is unchanged.
- **Short dates in the grains** (2025, July 2026, Sept 2026); the full dates stay in the text.

## 2026-12-28: The pond, 4 of 7: Selected Work and The Creative Lab (switched off)
- **Built:** Selected Work opens on Assay's balance made of grains; then the existing gallery slides over the scene, unchanged: five projects, dialogs, "All projects", `#work-N`. The Creative Lab is unchanged too. The scene stops drawing while they cover it.
- **Fixed:** a deep link on a fresh load landed in the wrong place once the gallery pinned (the loading page used to hide this); `WorkGallery` lands it again.

## 2026-12-28: The pond, 3 of 7: landing and Instrument Serif (switched off)
- **Built:** `PondPage`, shown only when the site is built with `NEXT_PUBLIC_POND=1`; the landing over the pond; Instrument Serif for the name and headings; `pond.css` (tall pinned stops with the 3D, a plain page without it).
- **The name** is real text until the 3D has drawn it on the water, and stays the page's h1.
- **Theme toggle:** the lotus bloom now waits, up to 0.7s, for the scene in the new theme, so it opens onto the finished picture.
- **Start-up fixes after going live (2026-12-28):** the 3D's words now wait for the real fonts (the wait failed at once where next/font's local fallback font is missing), and changing the theme before the words arrive no longer stops the 3D. Local loads: 60 of 60 showed it. On the live site 2 of the first 70 or so loads stayed on the plain page; most likely a stalled download (a later load of the page itself timed out), not proven. A 3D file held back 8 seconds locally still came on. First appearance on a cold start: about 3 to 6 seconds on Vedii's laptop, over the 3-second goal; about 2.5 of it is preparing the scene on the graphics chip.
- **Text over the 3D** sits on a soft patch of the page's own colour; contrast is measured on the rendered pixels. The words the 3D draws (name, years, tool names) were checked by eye only.

## 2026-12-28: The pond, 2 of 7: the scene engine (not used by the page yet)
- **Built:** `components/pond/`: a Web Worker (`pond.worker.ts`) draws the scene, `host.ts` tells it where the page is, `Pond.tsx` mounts it. Page sections are marked `data-stop`; anything opaque over the scene is marked `data-cover` and pauses it.
- **Slow start fixed:** the preview blocked on a 2.1 MB script and five images. Now the script is minified and lazy, and the images load after the first frame: 1.4 to 3.5s from page load on Vedii's laptop.
- **Contact fixed:** simpler grain shapes and a lighter mirror. On the laptop's Intel graphics: about 9ms of drawing per frame at Contact, against about 16 to 17ms available. The resolution drops by itself on slower devices.
- **Size:** 131 KB brotli (three 119, scene 12), over the old 120 KB budget for one lotus. It is never part of the first load.
- **Not checked:** real phones, Safari, Firefox.

## 2026-12-28: The pond (3D behind the whole page) approved
- **Decision (Vedii):** pond and alpona combined, Instrument Serif for the name and headings (Lora stays for body text), lotuses inspired by Vedii's reference pictures but made in code. Rejected on the way: a grain vine for My Story and four grain tiers for Tech Stack ("i don't like this two screen").
- **How:** seven pull requests behind a build-time switch, each merged once its checks pass (Vedii). Scope, rules and checks: `Phases.md`, "The pond".
- **Changes the earlier rules on:** 3D only on the loading page, no constant motion, no decoration behind text, the five-step pearl sequence. They are rewritten in pull request 7, when it goes live.

## 2026-12-28: PR #1 merged and live
- Merged `assay-case-study` into `main` with a merge commit (`ca08afe`) after Vedii checked the preview on a phone. The production site shows Assay as 01, Finora as 05 and no Nikot-e-Metro (checked in Chromium at 1440×900).

## 2026-12-28: Main branch renamed from `master` to `main`
- **Decision (Vedii):** renamed on GitHub and locally; README and LAUNCH updated. Older entries keep the old name.
- **Closed:** Vercel's production branch was still `master` just after the rename; checked again later the same day, it is `main`.

## 2026-12-28: Assay, Aptly, Veyra and Luma marked solo
- **Decision (Vedii):** all four are solo projects. Contribution is "Solo build." for Aptly, Veyra and Luma (no longer a draft); Assay keeps its own text. Finora unchanged.
- **Changes:** `content/work.ts`, LAUNCH (completed items removed; Assay added to the empty `area` and Results lists), Content, Phases. Assay's left-out-peers text already matched the README on `main`; the Excel image stays.

## 2026-12-28: Assay case study follows the README on the left-out peers
- **Source:** the Assay README in open PR #24 (not merged when copied). If it changes before merging, update `content/work.ts` to match.
- **Changes:** reasons for BILL and Marqeta, the with-Marqeta value and range, and the warnings sentence; dialog images replaced with the README's (scale frame, Toast valuation, Block source panel). The card cover is unchanged.
- **Differences left:** the page has the Excel summary, which the README lacks; the README has three sample-data stills, which the page lacks.
- **Closed:** why Marqeta was left out.
- **Confirmed by Vedii:** Marqeta was judged the loosest match at about 6:30 PM IST on 27 December 2026, and the share prices were entered after midnight. Keep "before any share prices were entered" on the page and in the README. PR #24 is now merged with reworded text ("judged by hand", "although the Peer Finder scored it highest of the seven"); the page matches it.

## 2026-12-28: Nikot-e-Metro removed (branch `assay-case-study`, committed, not pushed)
- **Decision (Vedii):** Selected Work is Assay, Aptly, Veyra, Luma, Finora. The "no screenshot shows a location" rule stays.
- **Changes:** its entry in `content/work.ts`; pin height 420vh → 350vh; the sixth gallery tint; docs. No project uses the "Screenshot coming" placeholder now (code and spec kept). `#work-5` is now Finora and `#work-6` points nowhere.
- **Checked:** lint, build; pinned at 1440×900, 1280×720, 1024×700 (01 to 05, `#work-5`, release after Finora); 390×844 in both themes with reduced motion; all five dialogs open, scroll, close and return focus. Not checked: real phones, Safari, Firefox, screen reader.
- **Left naming it:** history only (older entries here, completed phases, the handbook PDF).

## 2026-12-10: V2 Phase 03, remaining sections (handbook pages 10 to 12)
- **Asked:** The Creative Lab (replacing Minor Project Works), My Story simplified with a sticky year and a growing golden vine, Tech Stack as four cards with icons and "Used in", Contact copy-email, back-to-top and a final lotus bloom, hero recede and a golden line into Selected Work, `/type-specimen` out of production, no dev text in production. Same overrides; motion words Bloom, Grow, Unfold, Drift.
- **Docs updated before code:** Content, Design, Motion (motion words, Lab, Story, Stack, Contact, transitions, reduced motion), Rules, PRD, Architecture, Phases.
- **Built:**
  - `CreativeLab` with `lab/ChromaMini`, `lab/IteraMini` and `lab/PenguMini`. Fun and Minor were merged into it; `MinorWorks`, `FunProject` and `PenguMark` were removed.
  - `CopyEmail`.
  - `StoryTimeline` rewritten.
  - `StackMotif` now holds four line icons.
  - `ScrollReveal` is now attribute-based: `data-reveal` plus the `rv-*` CSS classes.
  - `usedIn()` in `content/stack.ts`, with a self-check of the matcher.
  - Generic deep links after the loader, in `Preloader.finish()`.
  - `.hero-recede`, `.work-line`, `.needs-js`.
- **Pengu: the real pet in an iframe.** pengu-three-omega.vercel.app sends no X-Frame-Options or frame-ancestors (checked 2026-12-10). So "Meet Pengu" (or a tap on the poster) loads it in `<iframe sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer">`. No CSS fallback reaction was needed. The poster is a real capture of the live page (480×300 WebP, 1.6 KB, no metadata).
- **Decisions:**
  - "Used in" is whole-word matching only. Results:
    - Languages → Finora, Itera
    - Creative development → Aptly, Veyra, Luma, Chroma Lab
    - AI/ML and backend → Aptly, Finora
    - Tools and deployment → Aptly, Finora
    - Not counted: Itera's "Motion" as "Framer Motion", and Finora's "multi-agent orchestrator" as "Multi-Agent Systems".
  - Group labels renamed to the handbook's names: "Frontend and creative" → "Creative development", "Tools, data and deployment" → "Tools and deployment". The 19 items are unchanged.
  - My Story:
    - Every fact, date, score, certificate and link is unchanged.
    - Removed: the sliding marker, the mobile sticky band and the dimming.
    - The active milestone switches at its midpoint.
    - Without the sticky column (mobile, reduced motion, no JS), each milestone shows its own year.
  - **Bug fixed:** the loader's `html[data-intro=done] .lotus-petal` rule also caught the `LotusBud` petals, which then lost their rotation. LotusBud now uses its own `.bud-petal` class.
  - Itera is our own 8-bar bubble sort, labelled as an example (about 10s). Chroma swatches are OKLCH demo colours made in the browser.
  - The case-study dialogs (`ProjectCard`) stay the only modal.
  - "Back to top" goes to `#main` (focus moves to the page start), and `#main` got the scroll margin, so it lands at 0.
  - `/type-specimen`: already dev-only (`page.dev.tsx`); confirmed absent from the build routes and the HTML.
- **Checks** (production, Chromium):
  - **Keyboard:** 48 stops from the hero to the footer, in logical order. Each has the focus outline, is scrolled into view, and none is hidden. Tab leaves the page at the end (no trap). The case-study dialog closes on Escape and focus returns. The Pengu iframe takes focus when loaded.
  - **Reduced motion:**
    - No `data-reveal`; the Itera sort shows the sorted state (Play disabled, Replay available).
    - Inline years, no sticky year, vine drawn.
    - No work-line or recede animation; swatch transition 0s.
  - **No JS:** all 3 Lab cards with their links, the poster, 19 chips, 4 "Used in" lines, the contact links. No `.needs-js` control shows, and no element has opacity 0.
  - **Theme toggle mid-animation** (Stack draw, Contact frame and bloom, Itera mid-sort): each ends in its final state, and Itera keeps sorting.
  - **Screens:** 390 and 1440 in both themes (screenshots below).
  - **Deep links:** on a fresh load and after Skip, `#work`, `#story`, `#stack` and `#contact` land at 64px (1440 and 390). `#work-3` activates project 3. The nav links land at 64.
  - **Interactions:**
    - Itera plays in view and stops offscreen, ending sorted.
    - Chroma changes the palette.
    - Copy email shows "Copied" and the status "Email copied", then "Copy email" after 2s. The clipboard contents themselves couldn't be read back in this headless browser, even for a direct write.
  - **Contrast:** the table is unchanged and enforced by lint (both themes, every body pair at least 4.5:1, light accent at least 3:1 as large text). New pairs:
    - Inline year: `accent` at `text-h2` (large).
    - "Used in" and the stack line: `muted` on `surface` (5.30 / 5.46).
    - Itera bars: `deco` on `bg` (4.37 / 6.03, UI at least 3:1).
    - The golden line is decoration.
  - **Lighthouse mobile ×3:** light 98/99/99 and dark 99/99/99. Accessibility, best practices and SEO 100 in all six runs. CLS 0, TBT 39–73ms, LCP 2.2s.
  - **First-load JS:** 168.1 KB brotli (166.8 before, +1.3 KB).
  - **Fonts:** 210 KB (5 files) for the page. Opening a case study adds Lora's math and symbol subsets (46.5 KB) for the "→" arrows in the architecture text (Phase 02 content), which brings it to 256.5 KB, over the 250 KB budget. It was seen once without a dialog and couldn't be reproduced.
  - **Frames at 390** (wheel scrolling over Lab, Story, Stack, Contact): p50 16.7ms, p95 16.8ms, 0 to 5 frames over 20ms per run.
  - **Production HTML:** 0 "TODO", "ask Vedii", "draft from README", "from Vedii, confirm" or "type-specimen".
- **Screenshots:** `.playwright-mcp/`:
  - `v3-sheet-1440-dark.png` (Lab, Story, Stack, Contact, footer)
  - `v3-sheet-1440-light.png`
  - `v3-sheet-390-both.png` (dark top, light bottom)
  - `v3-lab-pengu-live.png`
  - `v3-hero-to-work.png` (recede and golden line)
  - `v3-reduced-motion-story.png`
- **Not checked:** Safari and Firefox (scroll-driven animations are missing in Firefox, so no recede or line growth there, which is the intended fallback), real phones and touch tapping, screen readers, and the clipboard contents.
- **Open questions for Vedii:**
  - The font budget when a case study is open: change the "→" in the architecture text to words, or accept it.
  - Optional Pengu one-liner.
  - Confirm the Chroma Lab and Itera summaries and stacks (drafts).
  - Are the UI labels fine ("Generate palette", "Play"/"Pause", "Replay", "Meet Pengu", "Running from its live site.", "Copy email"/"Copied")?
  - Plus every Phase 02 question (the list below in LAUNCH.md).

## 2026-12-10: V2 Phase 02, project exhibition (handbook Option B)
- **Asked:** replace Selected Work with the pinned cinematic gallery, with real screenshots, a stacked-card fallback, a case-study panel and honest copy. Same overrides: strict palette, Motion not GSAP, no new dependencies, nothing invented.
- **Real screenshots** (Playwright, public landing pages only, no logins, 2026-12-10; 1440×900 cover and 390×844 mobile, WebP, 11 to 42 KB, no metadata): **Aptly, Veyra, Luma, Finora.** **Nikot-e-Metro: placeholder "Screenshot coming".** Its live page is a labelled street map of one city, and the Rules forbid showing a location, so the capture was taken and not published. Luma's and Finora's captures show their own sample data (Luma's demo workspace; Finora's sample user "Robin"); the alt text says so.
- **Built:**
  - `ProjectCard` (server; the card is plain HTML), `CaseStudy` (native `<dialog>`, opened by `command`/`commandfor` with a JS fallback, `closedby="any"`), `WorkGallery` (client; one `useScroll`).
  - `AlponaRing`, shared with the hero halo.
  - Removed: `WorkChapter`, `ProjectMark` and the work washes.
  - `content/work.ts`: `decisions`, `architecture` and `limitations` drafted from the READMEs (Nikot has no README, so nothing). `cover` became `{ desktop, mobile, alt, mobileAlt }`. Luma's untested-live-tests note moved from `planned` to `limitations`.
- **Decisions:**
  - The active index is derived from `p` in the scroll callback. The cards (`data-pos`, `inert`) and, through `flushSync`, the controls update in the same frame. CSS transitions do the project changes, so a new change retargets a running one and nothing queues.
  - Pinned mode needs ≥1024×640, hover with a fine pointer, and no reduced motion. Detail rows clamp to 2 lines (1 under 820px tall). If the info column still doesn't fit, it falls back to the cards.
  - Gallery-card fields that are null (`oneLine`, `category`, `role`, `status`) show nothing in production. The outcome line falls back to the tagline; Finora shows "Team project".
  - **Site-wide fix:** `html { scroll-padding-top }` made Chrome scroll the page up about 450px whenever a sticky-header control got keyboard focus (in the gallery that also changed the project). It is replaced by `main [id] { scroll-margin-top: 4rem }`, so anchor jumps still land below the header.
  - Deep links (`#work-N`) on a fresh load wait for the loader (it plays on every reload), then jump.
- **Checks** (production, Chromium, cache disabled):
  - **Scroll:** the pin starts and releases cleanly in both directions (stage at 48px from p 0 to 1). Active index, chapter buttons and progress bar agree on 276 of 276 samples (wheel, small trackpad-like steps, fast deltas, both directions). After a hard flick only the last card is visible.
  - **Controls:** the chapter buttons land on their projects. Theme switch by mouse and keyboard keeps the project.
  - **Deep links:** `#work-3` works on a hash change and on a fresh load after Skip or after scrolling through the loader, pinned and on the 390px stacked layout.
  - **Resize:** 900 gives stacked, 1280×720 and 1366×650 pinned, back to 1440 pinned.
  - **Keyboard:** chapter buttons, View all projects, the active card's GitHub, Live and Read the case study, then the list. Inactive cards are inert. The dialog moves focus in, blocks scroll, closes on Escape and returns focus.
  - **Fallbacks:** reduced motion, no JS and a touch tablet (1180px) all get the stacked cards with every action visible. 390px has no sideways overflow and every target is 44px.
  - **Production HTML:** 0 TODO, 0 dev markers, 0 location.
  - Lighthouse and frames are in `Motion.md`; lint and build pass.
- **Screenshots:** `.playwright-mcp/v2-gallery-transition-strip.png` (6 frames, Veyra → Luma, animations at 0.25× speed), `v2-gallery-sheet.png` (Finora and Nikot, both themes, 1440), `v2-gallery-390-{dark,light}-finora.png`, `v2-case-study-finora-light.png`.
- **Not checked:** Safari and Firefox (`command` falls back to JS there; the `@starting-style` entrance may be instant), real trackpads and phones, and a real demo video (none exists yet).
- **Open questions for Vedii:**
  - Nikot-e-Metro media (a crop without the map, or her own media) and its whole case study (no README).
  - `oneLine`, `category`, `role`, `status` and `teamOrSolo` for every project.
  - Confirm all "draft from README" text, including the new decisions, architecture and limitations.
  - Veyra's and Luma's contribution.
  - Demo loops if she records any.

## 2026-12-10: V2 Phase 01 (Vedii's handbook)
- **Asked:** handbook Phase 01 (hero order and copy, Bodoni Moda name, readability, portrait halo, navigation, project order and fields, no dev markers in production). Vedii's overrides: the palette stays strict (handbook Ivory → Rose, Champagne → Tan, Burgundy → Maroon); the loader stays but accepts input once the bloom ends; Motion, not GSAP; nothing invented.
- **Docs updated before code:** Design (palette mapping, contrast table without grain, typography, hero layout, navigation, buttons, backdrops), Motion (loader prompt, one-shot reveals, hero text, nav), Rules (fonts, readability), Content (hero copy, order, fields, Luma), Phases, Architecture.
- **Decisions:**
  - **Name in mixed case, not caps.** The handbook mock-up shows caps, but "BEDANTIKA" in Bodoni Moda at 64px is about 430px wide and doesn't fit a 360px screen. "Bedantika" fits exactly: 306px in a 306px column at 360, and 120px at 1440. Weight 600, latin, 15 KB. Total fonts are 210 KB, so Bodoni stays (no fallback to Cormorant needed).
  - The loader prompt comes at 2.5s (when the bloom ends); input counts from then. A burst during the fill completes it in 0.4s in 3D (worker: `max(fill, ease(burst / 0.4))`). The SVG lotus shows full colour at once, because the fill animation is dropped when the burst starts. Skip and reduced motion are unchanged.
  - **Readability:** the parchment grain is removed completely (component, CSS, `paper-*` tokens, and its rows in the colour check). The hero's corner lotus is removed too: its box reached under the CTA column at desktop widths, and the alpona halo is now the hero's motif. The photo-in-the-letters name became an optional hover treatment (fine pointers, motion allowed), as the handbook suggests; the name is solid `fg` by default.
  - **No text fades with the scroll:** `ScrollReveal` is now a one-shot IntersectionObserver entrance (600ms, only for blocks starting below the fold; it dropped Motion's `useScroll`). The hero text (label, tagline, intro, actions) is latched by `html[data-hero-text]` (set at stage 0.66 or on Skip). The name keeps its scroll-linked line rise in the stage (heading).
  - **Hero:** label (12 to 14px caps, muted), name, tagline (Cormorant italic, 28 to 36px), intro (body, muted), then the solid primary "Explore my work" and the underlined link "Get in touch". On desktop the portrait sits 4rem lower, with a 1px `deco` offset frame and a 16-petal alpona halo (35%, 1.25×). The halo and frame are siblings of `.intro-portrait > div`, so the pearl burst's selector and mask are unchanged. The hero clips sideways (`overflow-x: clip`) so the halo never makes phones scroll sideways.
  - **Body text** is `clamp(18px … 22px)` site-wide (22px at 1440). Buttons are radius sm everywhere, not pills, for one consistent style.
  - **Nav:** lotus mark (a link to the top), active underline via IntersectionObserver (a thin band at 45% of the viewport), and a solid `bg` with a hairline after 8px of scroll (transparent at the top). Link gaps shrink below 400px so the four links and the toggle fit at 360 with 44px targets. No hamburger.
  - **Projects:** the order is Aptly, Veyra, Luma, Nikot-e-Metro, Finora. The new fields are null except Finora `teamOrSolo: "team"` (already stated by Vedii). Luma: `built` is now exactly the README's "Current implementation"; the planned features moved to `planned`, shown as "Planned, not built yet". The README's note that live tests haven't run was added.
  - Dev markers: production already hid them (`Todo`, `FieldText`); confirmed 0 occurrences of "TODO", "ask Vedii" and "draft from README" in the production HTML.
- **Checks** (production build, Chromium): 1440, 390 and 360px in both themes, with no sideways overflow. Prompt visible about 2.7s after the lotus is ready (fade included), and a wheel at 1.5s is ignored. Early burst at about 2.7s: full colour. The slow scroll through the stage plays the pearl burst; at the end the portrait shows at opacity 1 with mask `none`, and the hero text stays at 1 after scrolling back. Nav: transparent at the top, solid when scrolled; the active link is correct for Work, Story, Stack and Contact. Reveals stay at 1 after scrolling back. Tab order: skip link, lotus mark, Work, Story, Stack, Contact, theme toggle, Explore my work, Get in touch, then each project's GitHub and Live, all with the focus outline. Reduced motion: `still`, SVG, prompt at once, no text transform. Hover photo works on fine pointers. Contrast table re-run (lint). Lighthouse in `Motion.md`.
- **Screenshots:** `.playwright-mcp/v2-hero-strip.png` (1440 dark, 1440 light, 390 dark, 390 light), plus the four single files.
- **Not checked:** Safari and Firefox for the new hero; real phones.
- **Open questions:** the name in mixed case (caps don't fit 64px on phones); is the hover photo worth keeping? Should the 22px body size apply site-wide (it does now), or to the hero only? Luma's new text and every new field still need Vedii's confirmation.

## 2026-12-10: Hero name with the photo in the letters
- **Asked:** "BEDANTIKA MONDAL" in caps, heavy, with Vedii's landscape photo inside the letters in black and white, an entrance where lines rise out of masks while the photo settles from 1.15, a slow idle drift, optional pointer parallax, portrait beside it, GSAP.
- **Vedii decided (2026-12-10):** no GSAP (Motion + CSS instead; GSAP isn't installed and would be a new dependency). The photo is a palette duotone, not grey: dark theme Rust to Rose, light theme Maroon to Tan, switched with the theme; no lotus-only colours.
- **Brief vs repo:** the hero is `components/sections/Hero.tsx`; Next is 16.5.1; the classes `.hero-composition`, `.headline-mask`, `.portrait-frame`, `TextScramble` and the `portfolio:ready` flow don't exist. The entrance is tied to the existing reveal (`--reveal`, step 4). There's no `typecheck` script, so `npx tsc --noEmit` was run instead.
- **Docs updated before code:** Design (Hero name), Motion (Hero name, reduced motion), Rules (Hero name photo), Content, Phases.
- **Decisions:**
  - **Pre-rendered duotones with `background-clip: text`** (`landscape-dark.webp`, `landscape-light.webp`, 1600×900, about 27 KB each, statically imported for the hashed URL and the blur placeholder). Rejected: a CSS filter (it can't apply to only the clipped image), an SVG `<text>` mask (no responsive line wrapping), and a filter on the whole `<h1>` (recomputed every frame of the drift). The source `public/images/landscape.jpg` was re-saved without metadata (the original had iPhone, Instagram and a date; no GPS).
  - Layers under each line: photo, blur placeholder, then `fg` as `background-color`, so the name is never invisible while loading or if the photo fails. Without `background-clip: text`, plain `fg`.
  - Each line is its own `background-clip: text` span inside an `overflow: hidden` mask. The photo is 115% of the column wide; the first line shows the skyline lights (`--band: 38%`), the second the light shirt (70%).
  - Size `clamp(3rem, 17cqi, 9rem)` in a container (the name column): "BEDANTIKA" measures 5.74em, so it fills 98% of the column at every width. The hero stacks below 1024px (was 768px), so tablets get the big name above the portrait.
  - Entrance: line 1 rises over 0.6 to 0.7, line 2 over 0.64 to 0.74, and the photo zooms 1.15 to 1 over 0.6 to 0.8. Reversible; Skip jumps to the end. The name keeps its old opacity fade; its 16px rise was replaced by the mask rise.
  - Drift: a registered `--drift` (15% to 85%, 40s, alternate) feeding `background-position`, which is a documented exception to "transform and opacity only". Pointer parallax is not built (optional).
- **Checks** (dev server and production build, Chromium):
  - 1440, 820 and 390px, both themes: no horizontal overflow; BEDANTIKA ends 14, 18 and 8px inside its column. Font size 97, 120 and 56px.
  - Entrance: at reveal 0.64, line 1 was 55px down and line 2 still hidden; at 1 both were at 0.
  - Reduced motion: no animation, no transform, size 115%, final positions.
  - `tsc --noEmit`, lint and build pass.
- **Not checked:** Safari and Firefox rendering of the clipped name (Chromium only this time); Lighthouse.
- **Open questions:** dark-theme legibility. Rust shadows on Maroon are about 1.5:1, so dark parts of the photo make letter edges weak (the B, D and M on the left). Options: brighten the midtones of the dark duotone (same end stops), or move the bands. The original `LandscapeImage.JPG` is still in the project root (untracked) for Vedii to delete.

## 2026-12-10: Theme toggle lotus bloom
- **Asked:** replace the theme-toggle colour ease with a lotus-bloom reveal from the toggle's centre (two petal rings, organic edge, a ripple ring ahead), View Transitions with a WAAPI-animated mask, a clip-path fallback, reduced motion instant, no dependency, under 3 KB gzip.
- **Docs updated before code:** Motion (Interaction: theme bloom; timing table; reduced motion; budgets), Design (Theme), Rules (Theme bloom), Phases, Architecture.
- **Decisions:**
  - Three mask layers on `::view-transition-new(root)`: inner ring (8 petals + centre disc), outer ring (8 petals offset half a step, 120ms later), then a circle that closes the gaps from 0.3s, so the page always ends fully covered. Keyframes are sampled in JS (31 steps, cubic in-out per layer) because one animation sets all layers' `mask-size` at once.
  - **Organic edge without a filter:** two hand-drawn petal shapes, each petal with its own turn (±4°) and size (±5%). I didn't use `feTurbulence`: the mask is re-rasterised at up to about 4000px every frame, and a turbulence filter at that size would drop frames. Say if you want it tried.
  - **Ripple colour** comes from the theme being covered (the ring runs over the old page): Rust 55% on Rose, Gold 40% on Maroon (`--ripple`). The ripple is a fixed element with `view-transition-name: theme-ripple`, so it sits above the bloom; its pseudo's mask is a 2px radial ring 12px ahead of the petal tips.
  - CSS transitions are off during the change (`html[data-theme-switching] * { transition: none }`), so buttons and links don't fade through a half-state inside the bloom.
  - **Fallback is the lotus veil, not a circle:** a veil in the new background with the same mask keyframes, then swap. This differs from the brief (a circular clip-path) because it is fewer lines and keeps the shape. Firefox takes it too: it has View Transitions but draws `::view-transition-new` without mask or clip-path (tested: static mask, clip-path and an animated mask were all ignored). It is routed there by a user-agent check marked `shortcut:`.
  - A system theme change with no stored choice still swaps instantly.
- **Checks** (production build):
  - Chromium 1440: both directions; a double click plus a click during the change gives one change; Enter and Space work, and the bloom starts at the button centre (1202, 24); the meta theme-color and localStorage are updated; no ripple or veil left behind.
  - Chromium 390: both directions, p95 16.8ms, one long frame at the snapshot.
  - Chromium fallback (with `startViewTransition` removed) and Firefox (Playwright Firefox): the veil blooms with the ripple and the theme is applied at the end, with no page errors. Reduced motion: an instant swap, no transition started.
  - Reload mid-change: the new theme (already saved), intro plays, no leftovers.
  - Contrast: lint re-run, tokens unchanged, table unchanged. Lighthouse in `Motion.md`.
- **Not tested:** Safari/WebKit. Playwright's WebKit needs system libraries (`libevent`, `libavif`, `libmanette`) that need sudo. Please check it on a Mac or iPhone, or run `sudo npx playwright install-deps webkit`.
- **Strip:** `.playwright-mcp/theme-bloom-strip-1440.png` (dark to light: click, small bloom, rings opening with the ripple, almost covered, done); `.playwright-mcp/theme-bloom-firefox-veil.png`.
- **Open questions:** is the lotus veil fine as the fallback (instead of a circle)? Should the bloom be softer (feTurbulence), at some frame cost?

## 2026-12-10: Five-step reveal; site pearl removed
- **Asked:** remove the site-wide pearl completely; make the loading-to-hero sequence exactly five steps: 1 user scroll, 2 petal burst, 3 petals orbit the pearl (unchanged), 4 the pearl descends from where the cursor left it to the portrait along a soft curve and bursts (flash, one ring, 10 to 14 sparks) while the portrait forms from the burst point, 5 normal scroll with no pearl. Reversible inside the stage, a hard flick never skips step 4, reduced motion is a plain fade, SVG fallback does the same steps, no JS shows the portrait.
- **Docs updated before code:** Motion (steps 1 to 5 replace the old steps 5 and 6; Site pearl section removed), Design (Pearl descent and portrait burst replaces Site pearl), Rules, Architecture, Phases, CLAUDE (a short "Loading-to-hero sequence" section).
- **Removed:** `SitePearl.tsx`, `pearl-follow-svg.ts`, `PearlAnchor.tsx`, every `data-pearl-anchor`, the site-pearl CSS, the SVG lotus's pearl circle and its gradient, the worker's `home` message, the 0.67 to 0.8 "pearl back to centre" blend. The section files are byte-identical to before the site pearl (b1b257a).
- **Decisions:**
  - Step 4 is one DOM pearl (`components/motion/pearl-burst.ts`) for both renderers, so the SVG fallback gets the same descent and burst. In 3D the worker posts the pearl's screen position and core size every frame until 0.75 (the host keeps a cached canvas rect, so reading it costs no layout); the DOM pearl takes over on that spot 0.5 to 0.56 while the 3D pearl fades. It takes over **before** the petals fade (0.52 to 0.68) because the petals and the 3D pearl share one canvas, faded as a whole in CSS. In SVG the DOM pearl is the pearl from the burst on, with the same spring and clamp (this replaces `pearl-follow-svg.ts`).
  - "From where the cursor left it": at 0.48 the follow target freezes instead of returning to the centre; the spring settles there. Idle and leave still return it to the centre during step 3, as before.
  - The descent is scroll-linked (0.72 to 0.9) but speed-limited (2.5× its length per second), and the burst fires only when the pearl has arrived and p ≥ 0.92. A hard flick therefore still shows the descent (about 0.4s at 390) and the burst; the end hold waits for the burst to finish (`settled`, 1.1s) before `done`.
  - Burst and portrait forming are CSS on `html[data-burst]`: one-shot keyframes for the flash, ring and 12 sparks (restarted by `display`), transitions for the pearl pop and the portrait (opacity, plus a radial mask whose radius is a registered `--pm`). Removing the attribute reverses the transitions: the portrait closes back into the point and the pearl re-forms; the sparks don't replay backwards.
  - Phones: the pinned hero is taller than the screen at 390, so the portrait's centre is below the fold during the stage. The pearl lands at the centre of the box's visible part (y 676 at 390×844); the mask grows from there.
  - Step 5 (`done`): `finish()` removes the DOM pearl and burst, disposes the worker, stops the pointer tracker, unsubscribes scroll and removes every loading-page listener, fixes `--reveal` at 1 and hides the overlay. Scrolling back up later shows the pinned hero with the portrait; the lotus does not come back (before, it replayed the stage in reverse after `done`). Skip and header links use the same `finish()`.
  - Colours: `--pearl-core`, `--pearl-glow`, `--pearl-spark` (light: Gold 60% + Tan core, Rust 55% + Gold halo, sparks and ring in the halo colour because the tan-gold core barely shows on Rose; dark: Gold core and sparks, the loading glow). The first sparks (6×3px in the core colour) were invisible on Rose and barely visible on Maroon: now 10×3px in `--pearl-spark`.
  - The mask first used an ease-out (59% after 100ms), so "forming from the point" was hardly visible; now 1s ease-in-out.
- **Checks** (production build, Playwright):
  - 1440 light, slow: the pearl is left at (461, 297) by the cursor, takes over at the 3D pearl's size (2.33× its 20px), descends to the portrait centre (1030, 474), swells (3.38×), bursts; portrait opacity 1; at `done` no `.pb`, no canvas, mask `none`; scrolling back to 0.5 shows the portrait, no pearl.
  - 390 dark, slow: lands at (188, 676), the visible part's centre; the same end state.
  - 1440 dark, reverse: burst at 0.95; back to 0.85: burst off, portrait 0, pearl on the curve (991, 446); back to 0.3: DOM pearl hidden, 3D pearl back; down to 0.95: bursts again; then `done`.
  - 390 light, hard flick 0.3 → 1: the pearl passes (118, 319), (156, 477), (194, 614), (190, 668) to (188, 676) in about 0.35s, bursts, `done`, portrait 1.
  - Resize 1440 → 390 mid-descent: re-measured, lands at the new box (188, 676).
  - SVG (no `transferControlToOffscreen`), 1440 slow and 390 reverse: the same results.
  - Reduced motion (390): `still`, SVG lotus, no `.pb`, no burst; portrait 0 at 0.5, 0.28 at 0.85, 0.56 at 0.9, 1 at the end; no mask.
  - No JS: no overlay, portrait opacity 1, no mask, alt "Portrait of Bedantika Mondal".
  - Reload after Skip: `play` again, 3D, scroll 0. No page errors in any run.
  - Lighthouse and first-load JS: in `Motion.md` budgets.
  - One run failed on the first try (the pearl barely moved and `done` never came): that page was in the background, where animation frames are throttled. Two reruns with the page in front passed. The same applies to a real hidden tab: step 4 waits until the tab is visible again.
- **Strip:** `.playwright-mcp/five-step-strip-1440.png` (dark: burst, orbit, descending, swelling, burst peak, formed); `.playwright-mcp/burst-peak-both.png` (burst peak, light and dark).
- **Not measured this time:** frame timings (not asked) and the lazy 3D chunk (the worker change is a few lines).
- **Open questions:** the lotus no longer replays if the visitor scrolls back up after the reveal; is that right? On phones the burst happens at the visible part of the portrait, not its true centre; fine?

**Superseded:** the "Site pearl" entry below (commit 6b527ae) was removed by this change.

## 2026-12-10: Site pearl
- **Asked:** a small DOM/CSS pearl (no three.js) that takes over from the loading pearl and hops between section anchors along a spiral, with a trail, long-section drift, a desktop cursor lean, a reduced-motion cross-fade; under 4 KB gzip, first-load +2 KB at most.
- **Docs updated before code:** Motion (Site pearl, reduced motion, budgets), Design (Site pearl: size, tokens), Rules (Site pearl), Architecture (`SitePearl`, `PearlAnchor`), Phases.
- **Decisions:**
  - `components/motion/SitePearl.tsx` builds its element in an effect (server renders nothing), so no JS means no pearl. Seven `<i>` trail dots and a `<b>` (glow, core) in a `.site-pearl` div at the end of `body`, `z-30`.
  - The rAF loop only runs while something moves (hop, fade, lean, trail, scroll) and is cancelled when the tab is hidden. Scroll position comes from a passive scroll listener; anchors are cached in document coordinates and re-measured on body resize (ResizeObserver), window resize, `data-intro` changes and each section change.
  - **Handoff:** the worker posts `home` (the pearl's rest point and the sphere's diameter in canvas px) at init and on resize; `lotus-host.ts` exposes `pearl()`; `Preloader` sets `handoff.at` (3D, or the SVG pearl group's box with the core at 30% of its width). While the stage progress is under 0.95 the site pearl sits there at the loading pearl's size (2.1× at 1440, 1.7× at 390), fading in 0.67 to 0.95. From 0.95 it spirals to the hero and shrinks to 22/16px. Scrolling back into the stage after `done` returns it there, as the loading pearl comes back too.
  - **Sticky hero:** the hero anchor is inside the sticky `.intro-stage`, so its cached y is the stuck y and only starts moving past the stage's end (same `revealEnd` as Preloader).
  - **Anchors:** Hero, Minor, Pengu, Tech Stack: inline after the heading text (gap 0.25em). Contact: after the email (gap 1.5rem). Selected Work: left gutter beside the heading (12px from the edge on mobile, 24px left of the content on desktop), pinned at 50% of the viewport through the chapters. My Story: left of the vine (in the 64px column gap on desktop, the 24px gutter on mobile), pinned at 55% (the marker's reading line). Pinned anchors drift ±20px with the section's progress and leave with its bottom edge.
  - The lean pulls 40% of the way toward the pointer, clamped to 70px, rather than going right under it, so hovering a link doesn't put the pearl on the link.
  - Colours: `--pearl-core` and `--pearl-glow` (light: Gold 60% + Tan core, Rust 55% + Gold glow; dark: Gold core, the loading glow). The glow pulse reuses `pearl-pulse` (transform only).
- **Checks:**
  - Placement: at 1440 and 390, both themes, with each section active (and mid-chapter in Selected Work and My Story), no visible text node, link or button within 1.5× the core radius of the settled pearl. Hero, Contact screenshots in `.playwright-mcp/`.
  - Handoff: 1440 3D: appears at (712, 389) = the loading pearl's rest point (the Interactive pearl entry measured 711, 388), lands on the hero anchor. 390 3D: (188, 387) to the hero (191, 205). SVG (reduced motion): (712, 528) = the SVG pearl's centre.
  - Hop: about 1.1s in real time; strip `.playwright-mcp/pearl-hop-strip-1440.png` (start, wide, tight, landing, settled; hero to Selected Work, light). Hard flick: settles on the anchor of the section it stops on, no stacked hops. Back up: hops back. Resize 1440 to 390: re-measured, 16px. Theme toggle: colours change live. Reduced motion: fade out, move, fade in; no pulse, no trail. No JS: no `.site-pearl`, hero visible. Reload: the loading page plays, then the handoff.
  - Sizes, frames, Lighthouse: in `Motion.md` budgets (first-load +1.7 KB brotli / +1.8 KB gzip; 60fps; Lighthouse 97 to 99, a11y 100, CLS 0).
- **Known limits:** mid-hop the pearl crosses whatever lies on the straight line between anchors (the strip shows it passing over "Selected Work" for a fraction of a second); it never rests on text. While scrolling, the pearl follows its anchor from the main thread, so during a fast flick it can trail the content by a frame.
- **Open questions:** is the light-theme pearl strong enough on Rose (its glow is subtle)? Should hops route around text (more code), or is a brief pass-over fine?

## 2026-12-10: Interactive pearl
- **Asked:** the loading-page pearl follows the pointer (spring, clamped to 35% of the shorter side), petals trail it with per-petal lag, glow grows near the pointer, press-and-hold tightens the orbits, glides home on leave, idle or touch release, exactly centred in the orbit's last third; passive touch; coalesced messages; SVG fallback follow. Sequence, palette and hero handoff unchanged.
- **Docs updated before code:** Motion (Interactive pearl, with numbers), Design (pearl), Architecture (`pearl-pointer.ts`, `pearl-follow-svg.ts`).
- **Decisions:**
  - One tracker (`components/motion/pearl-pointer.ts`) for both renderers: passive listeners only, mouse and pen via pointer events, touch via `touchstart`/`touchmove` (pointer events stop at `pointercancel` once a touch scrolls; touch events keep coming). Records state and calls `changed()`; no rAF of its own.
  - The host sends `{ type: "pointer", x, y (canvas NDC), r (35% of the shorter side in NDC), active, hold }` from one rAF that's only requested when something changed. The worker owns everything else.
  - Worker: the pointer is projected onto the plane through the pearl's rest point, facing the camera, clamped around the rest point's own screen position (not the viewport centre, which is a little lower). Spring: stiffness 60, damping 11 (about 0.7 critical). Each petal's ellipse centre is its own exponential follower of the pearl (rate 1.5 to 5/s); the scroll still drives the angle. Near-glow: sprite up to +35%, emissive and centre light brighter; hold: +12% sprite, brighter, orbits ×0.85, eased.
  - Last third: interaction fades 0.6 to 0.67 (spring heads home); the drawn offset (pearl and petal centres) is blended to exactly zero from 0.67 to 0.8, so the pearl is centred whatever the spring is doing. Gold rim uniform follows the drawn pearl.
  - Hold needs 180ms without moving more than 10px, so a tap or a scroll-drag never counts as a hold. Idle return doesn't fire while held.
  - The tracker goes quiet once the stage is fully scrolled past (`--reveal` = 1), so pointer moves over the rest of the page send nothing (found in testing: in `done` it was still posting a message per frame to the paused worker).
  - SVG fallback: the pearl circle is wrapped in `.lotus-pearl-follow` (its own pulse animation keeps its transform); same spring and timing on one main-thread rAF that runs only while active or settling. Started only when the lotus is SVG (at start, or on a 3D failure).
- **Checks:**
  - Mouse (1440, light, 3D), positions from the gold pixels' centroid: rest (711, 388); pointer at x 150 → pearl x 399 (the clamp predicts 405); right (1026, 372) vs predicted (1034, 367); hold keeps the position, glow up, orbits tighter; mouseleave: halfway home at 250ms, home at 1.2s; 2s idle: home; scroll with the wheel while moving: follows; stage 0.8 with the pointer far left: pearl exactly at rest (712, 390); scrolled back to 0.3: follows again. No console errors.
  - Touch (390, dark, CDP touch events): the pearl follows a finger; a drag scrolls the page (stage 0.20 → 0.34) and the pearl tracks it; no `preventDefault` on touch during the reveal.
  - Coalescing: 300 pointer events in 60 frames → 60 messages.
  - SVG: with no `transferControlToOffscreen`, and with a throwing `Worker` (3D failing at runtime): `data-lotus=svg`, pearl offset −161.5/−22.2 user units left, 0 at stage 0.85, follows again at 0.2, home after leave.
  - Reduced motion: `still`, SVG, no transform. Hard flick while moving: stops at the stage end (2251 of 2250), then `done`. Reload: restarts, 3D again.
  - Frames while circling, holding and scrolling: 60fps, p50 16.7ms, p95 16.8ms; over 20ms: 3 of 297 (390px), 6 of 296 (1440px). Main thread rAF (the worker renders off-thread).
  - Lazy 3D: worker 111.0 KB + host 1.4 KB = 112.4 KB brotli (was 111.3), under 120. First-load 163.8 KB brotli.
  - Lighthouse mobile: 94, 92, 97 then 97, 97, 95 (a11y 100, best practices 100, CLS 0). Interleaved A/B against the previous commit built separately: before 91, 95, 95; after 97, 97, 94. Run-to-run noise is about ±3; no measurable cost.
- **Open questions:** none.

## 2026-12-10: Gold replaces Olive, lotus colours, backdrops
- **Asked:** remove Olive, add Gold #D39237; lotus-only colours (#4E1221, #5D2222, #621841, #AB6068) for the lotus and backdrops; dark-theme lotus must not sink; gold rim on orbiting petals; original backdrops (parchment grain, vine frames, corner lotuses, work washes) with a tiny parallax.
- **Docs updated before code:** CLAUDE, Design (palette, tokens, contrast, lotus colour, new Backdrops section), Rules, Motion (parallax, colour names), Architecture (backdrop components), Phases.
- **Decisions:**
  - New `action` token for links and primary buttons: Maroon on light (7.46), Gold on dark (6.03; button text Maroon on Gold 6.03). Dark `accent` is Gold and the lint holds it to 4.5 there (it may be any text on dark); light `accent` stays Rust, large text and UI only.
  - Light `deco` is Rust and `deco-2` Gold (Gold at 1.24 on Rose is too faint for strokes, fine for fills and blossoms). Dark `deco` Gold, `deco-2` Tan. So the vine frame is Rust and Gold on light, Gold and Tan on dark, as asked, with no extra tokens.
  - Lotus-only colours are plain CSS variables in `:root` (not Tailwind colours, so no `text-lotus-*` utility exists); the lint fails if they appear outside globals.css or as text.
  - **Dark lotus:** raw contrast against Maroon is Deep 1.30, Wine 1.31, Blush 3.50. A gold halo can't lift every part: at 22% it made the dark bodies blend (1.12), so it's Gold 35% at the centre fading out by the tips (the centre reads as a silhouette, the tips against plain Maroon). Plus body Wine 65% + Blush, tip colour from 40% of the length (60% on light), sheen Blush 70% + Rose, key and rim lights ×1.45 (`--lotus-lift`). **Rendered, measured on screenshots:** dark lotus vs Maroon: darkest 10% of petal pixels 1.90, median 2.70, brightest 3.67 (raw tokens would be 1.30). Light lotus vs Rose: darkest 5.32, median 3.62, brightest 2.42.
  - Gold rim: a fresnel term weighted by distance to the pearl, on only while the pearl shows (orbit), added as emissive Gold: petals near the pearl light up gold on their grazing edges, no outline geometry.
  - Grain: two token-coloured fixed layers masked by a tiny tiling feTurbulence data-URI SVG (alpha mask only, so the colour stays a token). Peak alpha `--paper-alpha` 0.1 (layers at 60% and 40% of it); the lint checks text over `bg` mixed with `paper-a` at that alpha (light fg 7.11, muted 5.35; dark fg 7.13, muted 5.51).
  - Backdrop SVGs: shared defs in one zero-size, always-rendered SVG in the layout (never display:none, since content after the hero is display:none during the intro). Both lotus drawings are `<symbol>`s; each instance is `<svg><use>` (cut hydrated DOM after a first Lighthouse pass). Below-the-fold pieces use `content-visibility: auto`. Parallax is CSS scroll-driven (`animation-timeline: view()`, ±12px translate), off under reduced motion, still in browsers without it.
  - Hero corner lotus capped at `min(40vw, 15rem)`: at 21rem the blossom overlapped "View work" at 1440. The Contact lotus has its own top-right geometry (stem hanging from the corner, blossom upright) rather than the hero drawing flipped.
- **Checks:**
  - Colour lint: every pair in the Design.md table, both themes, including over the grain; Olive and lotus-as-text rules.
  - Text over backdrops, measured: each visible text element's colour against the worst background pixel behind it with all text hidden, scrolling the whole page at 390 and 1440 in both themes. 0 failures. (Excluded: elements mid scroll-reveal and elements covered by a sticky header; the first run's hero failures were the intro overlay, which returns at scroll 0, and the pill corners.)
  - Lighthouse mobile ×3: light a11y 100/100/100, perf 93/97/96, CLS 0; dark a11y 100/100/100, perf 97/95/97, CLS 0. One light run at 93: its long task is React hydration (react-dom chunk), as before this change; medians 96 and 97.
  - Frames: 60fps (p50 16.7ms, p95 16.7–16.8ms) in the intro and while wheel-scrolling the whole page, both themes, 390 and 1440; 4–9 of about 630 scroll frames over 20ms.
  - Each backdrop SVG under 4 KB (defs 3.6 KB, lotus symbol about 2 KB, vine corner 1 KB).
  - Screenshots in both themes at 390 and 1440 (loading lotus, hero, Finora chapter, My Story, Contact) and orbit frames showing the gold rim.
- **Open questions:** light-theme Gold is barely visible on Rose (1.24) as the vine blossoms and alpona fills; fine as decoration, or would Vedii like Tan there instead? Lighthouse performance has one run at 93 against the 95 floor.

## 2026-12-09: Five-colour palette, light and dark themes
- **Asked:** replace the 27-colour palette with Olive #6C714F, Rose #D2A7A7, Rust #6D382B, Tan #A18261, Maroon #3D1515 in light and dark themes; semantic tokens; contrast enforced; a theme toggle; everything on the new tokens, the 3D lotus updating live.
- **Docs updated before code:** CLAUDE, Design (palette, tokens, contrast table, components, lotus colours), Rules, PRD, Architecture, Content, Phases.
- **Checked contrast before deciding:** Maroon/Rose 7.46 (the brief said 7.5); Rust/Rose 4.37; Tan/Maroon 4.47 (the brief said 4.5: it is just under, still fine for large text and UI at 3:1). Olive: 2.39 on Rose, 3.12 on Maroon.
- **Decisions:**
  - Button labels are 18px semibold, which WCAG does not count as large text, so a Rust or Tan button fill would fail (4.37/4.47). Primary buttons are `fg` fill with `bg` text (7.46); the accent is the hover ring and focus outline.
  - Small eyebrow labels that were Amaranth (16px) become `muted`: the accent may not be small text.
  - `muted` = fg 85% mixed with bg (5.30 to 5.77 on bg and surface). `surface` = bg 88% + Tan (light) or Rust (dark). `line` = Tan or Rust 60% into bg.
  - Semantic tokens added beyond the brief's six: `deco` and `deco-2` (the two decoration colours per theme) and `lotus-*`.
  - Hex outside globals.css: `lib/palette.ts` (generated images and theme-color can't read CSS variables) and `app/icon.svg` (a favicon can't either); the check script verifies both use only the five. The old raster `favicon.ico` is removed.
  - Contrast and colour check: `scripts/check-colors.mjs` (no dependency), run by `npm run lint` and as `prebuild`.
  - Theme toggle aria-label "Dark theme" with `aria-pressed`, written by Claude (Content.md, to confirm).
  - Removed: the `onDark` button variant (dev specimen only; themes replace dark sections), the old semantic aliases (text, heading, border, focus, ornament), `app/favicon.ico`.
  - 3D lotus colours (tuned on screenshots): light, bud Tan 75% + Rose, base Maroon 50% + Rust, tip Rose 55% + Tan, warm Tan, pearl Tan, pod Olive, lights Rose (petals read warm and darker than the Rose page); dark, bud Rose 70% + Tan, base Rust, tip Rose, pearl Tan, pod Olive. Lights raised slightly (hemisphere 1.15, key 1.9) so the darker light-theme petals keep their gradient. The host reads `--lotus-*` resolved through a probe element and a MutationObserver on `data-theme` sends `colours` to the worker, which repaints uniforms, lights, crown, pearl and its glow texture without a reload.
- **Checks:** colour check passes (table above, both themes) and fails on a weakened `muted` or a stray hex (tried). Lint, typecheck, build clean. Lighthouse mobile ×3: light a11y 100/100/100 (perf 97/97/98), dark a11y 100/100/100 (perf 98/98/97; dark forced with a Blink flag and confirmed on the final screenshot). Screenshots of loading lotus, hero, Finora chapter and My Story in both themes at 390 and 1440. Live repaint and keyboard toggle (aria-pressed, stored, Rust focus ring) tested.
- **Open questions:** Vedii to confirm the toggle label "Dark theme"; whether the light-theme lotus should lean rosier (it reads warm tan-brown on the Rose page). Lighthouse audits the page during the intro, so later sections are covered by the contrast table and the lint, not by axe.

## 2026-12-09: Pearl detail
- **Asked:** a glowing pearl at the orbit centre: sphere plus glow, theme tokens only, 0.6s fade-in with the burst, 4s pulse, fade-out over the last third of the orbit; SVG fallback with the same timing; reduced motion still. Nothing else in the sequence changes.
- **Already there from the orbit rework:** the glow sprite (0.8s fade-in, 4s pulse), the SVG pearl circle, orbits centred on it. Added: the sphere mesh, token mixes toward Ivory Bloom, 0.6s fade-in, its own fade-out over 0.67–0.95 of the stage, the SVG timing, and the still pearl under reduced motion.
- **Decisions:**
  - "About the size of the old seed pod": there never was a seed pod; sized to the centre bud (sphere radius 0.09, glow 0.62).
  - "Fades out while the name rises in the same spot": the pearl fades 0.67–0.95 while the name rises 0.6–0.78, but the name stays in its hero column (left on desktop, top on a phone); moving it would change the layout, which this brief says not to touch.
  - Reduced motion has no burst, so its pearl shows still at the lotus centre once the cross-fade starts.
- **Built:** worker sphere (radius 0.11) plus glow sprite (0.85), colours mixed from Honey Oatmilk and Powder Rose toward Ivory Bloom through three's `Color` (no hex in code); fade-in 0.6s, fade-out over 0.67–0.95 of the stage, 4s pulse on both; CSS: SVG pearl fades in over 600ms, out over the same last third, pulse only without reduced motion.
- **Tuning:** the first glow had an Ivory Bloom core, which disappeared on the Ivory Bloom background, so the pearl barely read; the core is now warm (Honey Oatmilk with 35% Powder Rose), and the pearl a little larger (0.09 → 0.11).
- **Tests:** frames 60fps everywhere (see `Motion.md`); reduced motion: SVG pearl at opacity 1, no animation, once the cross-fade starts; Lighthouse ×3 97, 96, 98; lazy 111.3 KB (under 120).
- **Strips:** `.playwright-mcp/lotus-pearl-strip-3d-390.png`, `.playwright-mcp/lotus-pearl-strip-3d-1440.png`, `.playwright-mcp/lotus-pearl-strip-svg-390.png` (burst, orbit mid 0.5, orbit late 0.8 with the pearl fading).

## 2026-12-09: Orbit rework and smooth petals
- **Asked:** remove all petal outlines and facet seams, make petals opaque with faked softness, replace the reform with a scroll-linked orbit around a glowing pearl in a pinned 250vh landing stage, lock input for the burst only.
- **Docs updated before code:** Motion, Design, Rules, Architecture, PRD, Phases.
- **Decisions:**
  - "Stage about 250vh" read as 250svh of pinned scroll (wrapper = hero + 250svh), as with the 150svh before.
  - "Scroll snapping or clamp": kept the clamp that already works (nothing after the hero is rendered during the stage, plus the 400ms hold); scroll snapping would fight the scroll-linked orbit.
  - The pearl is a sprite with a radial-gradient texture drawn once in the worker (Honey Oatmilk to Powder Rose to transparent): petals in front hide it, petals behind are covered by it.
  - The release fades the whole lotus layer in CSS (petals and pearl together) rather than making the opaque petals transparent again, which would bring the sorting seams back.
  - The canvas grows from 1.8× the lotus box to a viewport-sized square so orbiting petals are never cut at a box edge; the camera zoom keeps the lotus the same size.

- **Built:**
  - Worker: rims and outline geometry removed; petals opaque with depth write; fresnel brightening toward Ivory Bloom (18%), warmer tips (30% toward Honey Oatmilk in the top 30%), nearer petals brighter (view depth); rim light softened (1.4 → 1.0). Burst (1s) lerps each petal from its place onto its own tilted ellipse (semi-major 1.3–2.3, flattened 35–70%, phase starting on the petal's own side so the burst flies outward). Orbit angle = phase + speed × (progress × 1.25 turns + idle drift); second half widens the orbits up to 2.3×; tumble follows burst, drift and progress. Pearl: a sprite with a radial-gradient texture drawn once in the worker; slow 4s pulse; the warm point light follows it.
  - The canvas is a viewport-sized square centred on the lotus box; the host sends a camera zoom (lotus stays its box size) and an orbit scale (`room`: 1 on desktop, about 0.73 on a 390px phone, minimum 0.6) so the halo fits a narrow screen.
  - Preloader: lock 1.2s (the burst only); sends scroll progress to the worker.
  - CSS: 250svh stage; burst keyframe ends on the orbit start; release timings (lotus layer fades 0.55–0.95, background 0.5–0.8, name 0.6, text 0.7, portrait 0.8); SVG orbit: the burst cloud turns 450° with the stage and each petal spins 240°, widening in the second half. The stroke rule and the reform/dip keyframes are gone.
  - SVG: no strokes (rim, vein and stamen filaments removed; anthers kept as dots), a pearl circle with a radial gradient; burst directions spread all the way round by golden angle (the first try sent them only upward, so the cloud swung around the pearl as a one-sided arc); flight 95–159 units (was 130–218) so it stays on a phone screen. 7.5 KB raw (was 11.9).
- **Tests (production build, localhost, 390px unless noted):** wheel, touch, ArrowDown, PageDown, Space, click, Enter: burst, then the stage at y=0 with focus on the hero and the page not inert. Skip at 0.3s: done at the end of the stage. Wheel at 2s ignored. Reduced motion: still, then a plain cross-fade. No OffscreenCanvas, SwiftShader, no WebGL: SVG, no errors. No JS: no overlay. Reload from mid-page: top, overlay plays. Hard flick: with the lock now only 1.2s, the rest of a long wheel storm runs through the stage and stops at the end of the hero with Selected Work hidden; it appears below the fold only after 400ms still. Slow scroll: progress rises steadily, Selected Work never on screen early, scrolling back reverses the orbit.
- **Strips:** `.playwright-mcp/lotus-orbit-strip-3d-390.png`, `.playwright-mcp/lotus-orbit-strip-3d-1440.png`, `.playwright-mcp/lotus-orbit-strip-svg-390.png` (filled, burst, orbit early 0.15, mid 0.4, late 0.7, hero 1).
- **Open questions:**
  - The SVG fallback orbit is circular (the whole cloud turns around the pearl), not separate ellipses per petal.
  - Blocking time in Lighthouse rose to 140–180ms (from 50–130ms); Performance stays 97–98. Not traced yet.
  - The bud's tip still reads pale (near white) when filled: the inner layers lift toward Ivory Bloom and catch the warm centre light.

## 2026-12-09: Lotus polish (rims, gradient) and the draft/TODO markers
- **Rims:** the white crisscross lines came from `EdgesGeometry` picking up the collapsed (zero-area) rows at each petal's tip and base. The rim is now each petal's outline only: a `LineLoop` traced from the same surface function as the petal (`petalPoint`), up the u=-1 edge and down the u=+1 edge, 48 steps. Inner two layers' rims at 40% opacity. `EdgesGeometry` and `LineSegments` are no longer imported.
- **Gradient:** colours follow the lightness again: deep at the base (Petal Dust #B65A7C), light at the tip (Powder Rose #E2A6BA). Vedii's brief again named them the other way round ("deeper Powder Rose", "lighter Petal Dust"); in our palette Powder Rose is the lighter one, so "deeper base, lighter tip" was kept. The gradient spans the full petal; outer tips lift 20% toward Ivory Bloom, inner 15%. One midrib streak replaces the 7 side veins. Lights are lower (hemisphere 1.6 → 0.95, key 2.4 → 1.6, translucency 0.28 → 0.22, centre glow 2.2 → 1.1), because the old lighting washed the pinks out to white.
- **Markers, confirmed dev only:**
  - `components/ui/Todo.tsx` returns only its children when `process.env.NODE_ENV === "production"`; `FieldText`, `WorkChapter` and `StoryTimeline` hide empty TODO fields with `isProd`.
  - Production HTML: 0 visible "[draft from README, confirm]" or "[TODO: ask Vedii]" markers. Dev server HTML: 20 and 15. In the client chunk, production compiles `Todo` to `return a`; the label string remains only as an unused default value. The `.outline-dashed` CSS rule exists in the stylesheet but nothing uses it in production.
- **Strip:** `.playwright-mcp/lotus-polish-strip-390.png` (filled, mid-burst, reformed). Sequence and layout unchanged.

## 2026-12-09: Phase 8 fixes after Vedii's video review
- **Asked:** (1) petals looked like flat pointy stars; (2) no SVG on first paint; (3) burst, then reform, then a scroll-linked hero reveal in a pinned stage, because one flick skipped the hero; (4) play on every reload; (5) a blank "Loading…" tab for about 16s.
- **Docs updated before code:** PRD, Rules, Architecture, Design, Motion, Phases, Content.
- **Problem 5, measured on https://bedantikamondal-personalportfolio.vercel.app before any change:**
  - curl ×5: TTFB 0.24–0.65s, `x-vercel-cache: HIT` (Mumbai edge). Cache-busting query strings also HIT (static page).
  - Lighthouse simulated mobile: Performance 97, server response 100ms, FCP 1.3s, LCP 2.4s, observed first paint 0.72s.
  - Lighthouse with real DevTools throttling (slow 4G): TTFB 563ms, document done 873ms, first paint 2.03s, LCP 3.46s, load 3.79s.
  - **Conclusion:** nothing on the site comes close to 16s; a tab spinning on "Loading…" means the HTML hadn't arrived, so it was the network (DNS, connection or the phone's link), not the server.
  - The site's own part: first paint waited about 1.1s after the HTML for the render-blocking stylesheet, which competes with 192 KB of preloaded fonts. Fix: `experimental.inlineCss` (Next config, no dependency), so the overlay paints straight from the HTML.
- **Decisions:**
  - **No JS:** still no overlay and no pinned stage. Vedii's list named no-JS as an SVG case, but a fixed overlay can't be dismissed without JS; the hero shows at once instead. To confirm.
  - **"Stage about 150vh":** read as 150svh of pinned scroll (wrapper = hero + 150svh).
  - **Reveal end hold:** at the end of the reveal the scroll is held until it has been still for 400ms. A flick can't carry past the hero, and header anchor clicks end the hold.

- **Built:**
  - `intro-script.ts`: runs on every load; manual scroll restoration and scroll to top; `data-intro` (play/still) and `data-lotus` (wait/svg).
  - `Preloader`: loads the 3D lotus at once (ring meanwhile, SVG after 3.5s or on any failure); input lock with non-passive wheel/touch handlers through burst and reform (2.85s); writes `--reveal` from Motion `useScroll`; holds the end of the reveal until wheel, touch, keys and scroll have been still for 400ms; pauses the 3D once it has faded out; Skip jumps to the end of the reveal.
  - Hero wrapped in `.intro-wrap` (an `::after` of 150svh) with a sticky `.intro-stage` (top 3rem). While `reveal`, everything after the hero is `display: none`, so the scroll physically stops at the end of the hero.
  - Worker: smooth ovate petals (superellipse width, widest at 40%, cup and bend, 24×12 segments, smooth normals), satin roughness 0.6 (0.32 gave a hard white highlight), real-time clock from `ready` (a 12-frame check behind the ring), burst 1.2s then reform 1.5s, then rest; no "done" message any more.
  - CSS: ring, `data-lotus` visibility, SVG burst-and-reform keyframe, scroll-linked reveal (transforms only without reduced motion). The old hero intro keyframes are gone.
  - `next.config.ts`: `experimental.inlineCss`. The HTML grows from 14.2 to 23.0 KB Brotli (the CSS also ends up in the RSC payload); in exchange there's no render-blocking stylesheet request.
- **Tests (production build, localhost):**
  - Wheel, touch swipe, ArrowDown, PageDown, Space, click and Enter on the prompt: burst, then reveal at y=0 with the hero focused and the page not inert. Skip at 0.3s: done at the end of the reveal. Wheel at 2s: ignored. Reduced motion: still, then straight to reveal. No OffscreenCanvas, SwiftShader, no WebGL: the SVG plays, no errors. No JS: no overlay, no pinned stage, hero visible. Reload from mid-page: lands at y=0 and the overlay plays.
  - Hard flick: a 40-event wheel storm during the burst leaves y=0. A 30-event storm in the reveal stops at the end of the hero with Selected Work hidden; after 400ms still, Selected Work appears below the fold; the next scroll goes into it. (The first version failed: at the end, wheel events make no scroll events, so the hold timer ran out mid-flick. Fixed by restarting the hold on wheel, touch and keys too.)
  - Slow scroll (60px steps): reveal rises steadily, Selected Work never on screen before reveal 1; scrolling back reverses it to 0.
  - Numbers: see `Motion.md`, performance budgets. The first frame-timing harness patched the worker's rAF and itself slowed frames to 19–23ms; the plain in-page measurement shows 60fps throughout.
- **Strip:** `.playwright-mcp/lotus-strip5-1440.png`, `.playwright-mcp/lotus-strip5-390.png` (bloom, filled, burst, reformed, hero revealing).
- **Open questions:**
  - No JS: no overlay (it couldn't be dismissed). OK?
  - On a phone the hero is taller than the screen, so the portrait is below the fold during the pinned reveal; it comes into view as the page scrolls on after the reveal.
  - Hold: after the reveal, the page waits for 400ms of stillness before Selected Work exists below. Fast scrollers feel a short stop there, which is the point; judge on a real trackpad and phone (momentum).
  - The overlay is Ivory Bloom (a pale blush), read as the "pink background".

## 2026-12-09: Phase 8 rework: the 3D lotus becomes the loading page
- **Asked by Vedii:** remove the lotus beside the hero name; the 3D lotus replaces the CSS preloader.
  - Sequence: bloom, colour fill, rest, "Scroll To Load More", petal burst on input, then the hero intro.
  - The look follows two reference images (pearl lotus with gold rims, layered pink lotus).
- **Docs updated before code:** PRD, Design, Motion, Rules, Architecture, Phases, Content, CLAUDE.
- **Decisions:**
  - **Gold rim token:** Pomelo Olive (active). Pondstone is the closer gold but reserved, so it needs Vedii's OK.
  - **Fill colours:** the brief named "deep Powder Rose base, lighter Petal Dust tip". Petal Dust is the deeper colour in our palette, so the lightness was followed: base Petal Dust, tip Powder Rose. To confirm.
  - **Reduced motion** now shows the overlay as a still: coloured lotus, prompt, plain fade. Before, it skipped the preloader.
  - **The hero stays at opacity 1 under the overlay** until the burst starts, so LCP isn't tied to the visitor's input. Its intro animations start with the burst, behind the still-opaque overlay.
  - **Scroll lock** is CSS (`overflow: hidden` on html in `play`/`still`, plus `scrollbar-gutter: stable` so unlocking doesn't shift layout).
- **Built:**
  - Removed: `HeroLotus.tsx`, its `.hero-lotus` CSS and its docs. The h1 is back to a plain heading, with `tabIndex={-1}` as the focus target.
  - New: `LoadingLotus.tsx` (server SVG, 5 layers, 25 petals). `Preloader.tsx` is reworked (client: input, Skip, `inert`, focus, lazy 3D); the SVG is passed in as children, so its markup costs no JS.
  - `intro-script.ts` has the new states. `lotus-host.ts` and `lotus.worker.ts` are reworked; the worker messages are init, size, run, burst, dispose → ready, fail, done.
- **Tuning found while testing:**
  - Without an environment map, a metallic crown renders black, so the crown is non-metallic.
  - The undersides of the near petals face away from the key light. Fixed with a frontal key light, an all-Ivory hemisphere light and a small "translucency" term (part of the petal colour added as glow).
  - The burst was gentled so petals fade before the canvas edge (the canvas is 1.8× the lotus box).
  - One ~96ms hitch at the SVG → 3D hand-off was fixed with `will-change: opacity`, and by hiding the SVG (`visibility`) once the canvas has faded in.
- **Tested (Playwright, 390px, production build):**
  - Wheel, touch swipe, ArrowDown, PageDown, Space, click on the prompt and Enter on the prompt each go play → burst → done. Focus lands on the h1, `inert` is cleared, scroll works.
  - Skip at 0.8s works. A wheel at 2s is ignored.
  - Reduced motion goes still → fade → done.
  - Reload: no overlay.
  - 17s idle: still up, with the strong pulse running.
  - Puppeteer (real Chrome): no JS shows no overlay with the hero visible; no WebGL and SwiftShader both play the SVG sequence, with no errors.
- **Numbers:** in `Motion.md` (Phase 8 budgets). The LCP element moved from the "Contact" link (the old preloader hid the hero) to the portrait, so the simulated LCP is 2.0s (budget 2.5s) and the observed LCP is about 0.13s.
- **Screenshots:** a 3-frame strip (bloom, filled, mid-burst; 3D row and SVG row) at 1440px and 390px, shown to Vedii before committing.

### Open questions (Phase 8 rework)
- Gold rim: allow Pondstone instead of Pomelo Olive?
- Fill colours: base Petal Dust, tip Powder Rose (the lightness was followed, not the names in the brief). OK?
- The 3D petals read more open and spiky than the SVG ones; Vedii to judge the shape on a real phone.
- The SVG lotus is 11.9 KB raw, over the old 10 KB target; the target is now 12 KB.

## 2026-12-09: Phase 8: 3D hero lotus
- **Approval:** Vedii approved `three` as a new dependency for this feature only and put one lightweight 3D lotus in scope. The docs were updated first: CLAUDE, PRD, Rules ("3D lotus" section replaces "no heavy WebGL"), Architecture, Design, Motion, Phases.
- **Dependencies:** `three` 0.187.0 (r187, latest on npm). Also `@types/three` as a dev dependency, because three ships no TypeScript types (needed for the build).
- **Sources:** the threejsresources MCP was connected. Guides used:
  - `/guides/scene-renderer`: renderer setup, DPR cap, render loop, dispose.
  - `/guides/mobile-performance`: DPR cap, context loss (verified r181).
  - `/guides/shader-precompile`: `compileAsync` (verified r186). Not in the final worker version.
  - `/guides/addons-imports-cdn`: named imports.
  - The API was checked against the installed r187 source.
- **Placement:** beside the name, with no option screenshots needed.
  - Measured at 1440px and 390px, there is free space right of the name of about 2em of the name's font size.
  - The slot is `absolute`, sized in `em` of the hero name: 1.8em (about 173px) on desktop, 1.6em (77px, 85% opacity) on mobile.
  - It doesn't overlap the name, the text or the portrait, and CLS is 0.
  - The h1 and the slot share a wrapper that carries `intro-name`.
- **Design:** three rings of curved, cupped petals (8 Petal Dust, 8 Powder Rose, 6 Ivory Bloom) around a flat-topped Olive Grove seed pod.
  - Lambert materials, hemisphere light plus one key light, transparent canvas.
  - Colours are read from the theme CSS variables. No leaf: not needed.
- **Behaviour:**
  - The bud swaps in behind the preloader.
  - It blooms over 2s from the end of `preloader-out`, then breathes and turns slowly.
  - Pointer tilt on fine-pointer, hover-capable devices only.
- **Architecture: three.js runs in a Web Worker on an OffscreenCanvas.**
  - Why: the first main-thread version took Lighthouse from 99 to 76–88 (TBT up to 1.2s). three's evaluation and WebGL context creation are single 250–315ms tasks under 4× throttling, and yields can't split them. They would also stutter the preloader's stroke draw on slow phones.
  - With the worker: Performance 97–98, TBT 170–200ms.
  - Files: `HeroLotus.tsx` (gate, in first-load), `lotus-host.ts` (lazy, main thread), `lotus.worker.ts` (worker, the only file that imports three).
  - No react-three-fiber: it would add React reconciler code on top of three, and the scene is about 200 lines.
- **Fallbacks, all verified:**
  - JS off, no WebGL (`--disable-3d-apis`), software WebGL (SwiftShader) and 2 cores: SVG stays, no errors.
  - Reduced motion: three is never requested (7 JS requests, same as before).
  - A 30ms-per-frame main-thread load fell back in the first (main-thread) version. With the worker, the frame check times the worker's own frames, so main-thread load no longer triggers it.
  - Visibility: the host sends `run:false` when scrolled away or the tab is hidden, and `run:true` on return.
  - One worker and one canvas.
- **Intro order (measured):** `preloader-out` ends 2.78s → bloom starts, name rises at 3.08s, text at 3.33s, portrait ends 3.68s. The portrait is still the last element to appear; the lotus keeps opening until about 4.8s.
- **Numbers:** in `Motion.md` (first-load +0.4 KB brotli, lazy 108.5 KB of a 120 KB budget, frames p95 16.8ms).

### Open questions (Phase 8)
- Vedii to review the look (petal shape, colours, size beside the name) on a real phone.
- First-load JS grew by 0.4 KB brotli: the gate component. It can't be zero with any client-side gate; accept?
- Turbopack also copies `lotus.worker.ts` source into `/_next/static/media/` (7 KB). Never requested; it's our own code. Left as is.
- Safari before 17 (no OffscreenCanvas WebGL) gets the SVG, by design.

## 2026-12-09: Certificates added (Vedii approved publishing; pushed in `633bb14`)
- The root files are really named "Buildaton Certificate.png" and "Hackrit Certificate.png" (PNG, 2250×1591 and 2000×1414), not "BuildationCertificate"/"HackritCertificate".
- Site copies: `public/certificates/buildathon-certificate.png` and `hackrit-certificate.png`.
  - Only IHDR, IDAT and IEND are kept, with the IDAT bytes copied verbatim: pixels identical (checked by decoding both).
- Hidden metadata removed:
  - EXIF: resolution and orientation only; no GPS or camera data.
  - XMP: `pdf:Author` (the exporters' names: "anushka singh" / "Swastika Mandal"), `dc:title` ("Build w Gemma Certificates - 175" / "Hackrit Certificates - bedantika"), `xmp:CreatorTool` (Canva doc/user/brand IDs, incl. "CANVA PRO Krish Goenka"), a Facebook ID, and an AI-content flag.
  - The Buildathon file also had a signed Canva C2PA manifest (`caBX`).
  - After stripping: no metadata chunks at all (checked by listing every chunk).
- Visible content, for Vedii to decide on:
  - Name, logos (Techno India University with "West Bengal", GDG On Campus, Build with Gemma, Hackrit, DevX 2.0), signer titles, and handwritten signatures.
  - **No ID numbers, QR codes, email or phone.**
  - "West Bengal" is a location in the logo artwork; left untouched (pixels not edited).
- My Story chapters 2 and 3 each have "View certificate" links: new tab, `rel="noopener"`, and screen-reader text naming the chapter (both visible labels are identical).
- The Buildathon PNG is 2.3 MB. It isn't loaded by the page, only on click.

## 2026-12-09: Pre-Phase 6 update: resume, location, metadata
- **Resume:** removed. Vedii is rebuilding it and **a resume will be added later**.
  - Removed the hero Resume button and `site.resumeHref`.
  - No `#` link is left; there was no other resume link.
- **Location:** never shown, in the copy, metadata or structured data. It was never filled anywhere; it's now off the open questions.
- **Metadata:** nothing visible: no badges and no "last updated" text. (The footer's "© year" stays; it was asked for in step B.) Only the invisible link-preview basics remain:
  - `<title>`: "Bedantika Mondal · creative developer"
  - The meta description (draft, confirm): "I'm Vedii (Bedantika Mondal), a CSE student in AI/ML. I build creative frontends and AI tools, like Aptly and Veyra. Built to think. Made to feel."
  - The same two as Open Graph / Twitter tags, plus the lotus preview image, the canonical URL and the icons.
  - **Removed the `Person` JSON-LD** ("keep only the basics"); Rules.md updated.
- The certificate originals in the root ("Buildaton Certificate.png", "Hackrit Certificate.png") are git-ignored.

## 2026-12-09: Phases 6 and 7: polish, SEO and launch checks
- Approved and scoped by Vedii: no new sections. Docs were updated first (Phases, Architecture, Design, Content, Motion).
- **Favicon:** the preloader lotus in Wineblossom on Ivory Bloom.
  - `app/icon.svg` and `app/apple-icon.tsx` (180px, `next/og`).
  - `app/favicon.ico` (16/32/48px), drawn once from the same path with Pillow; the throwaway script stays outside the repo.
  - `/favicon.ico` now returns 200.
- **Metadata:**
  - Title, plus a description marked draft, confirm (146 characters). Canonical, Open Graph and Twitter `summary_large_image`.
  - `app/opengraph-image.tsx`: 1200×630, the lotus plus name, name line and tagline, in Cormorant SemiBold from the static TTF (the image renderer can't read woff2 or variable fonts). The font read is cached (`"use cache"`) so the image is prerendered.
  - `Person` JSON-LD on `/` (required by Rules.md).
  - `sitemap.ts` and `robots.ts`.
  - `metadataBase` and `site.url` are https://bedantikamondal-personalportfolio.vercel.app (the repo's homepage). This changes with a custom domain.
- **/type-specimen:** renamed to `page.dev.tsx`. `next.config.ts` adds the `dev.tsx` page extension outside production only, so it's in `npm run dev` but not in the build (404 in production). Still noindex.
- **Accessibility:**
  - axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A and AA plus best practice) at 1440 and 390px, motion on and reduced: **0 violations** in all four runs.
  - 11 "incomplete" contrast checks at 390px, where axe couldn't read the background under a sticky band. All 12 text/background pairs on the page were then computed directly: all pass and match the `Design.md` tables (lowest: Petal Dust large numerals, 4.0:1).
  - Fixed touch targets under 44px (header links, Minor Works Live links, Contact GitHub/LinkedIn, footer Email) and the focused skip link (now 128×44).
  - Confirmed:
    - One h1 and no skipped heading levels. Header, two named navs, main and footer. Every section is named.
    - All 24 SVGs are aria-hidden. The portrait has alt text.
    - All 27 tab stops show a focus style. The skip link is the first tab stop and moves focus into main.
- **No-JS HTML (scripts off):**
  - Preloader hidden, all content visible, "3 chapters", 19 stack items, both Kaggle links, dividers fully drawn, no TODO or draft tags.
  - The only invisible texts are the alternate story years, which are aria-hidden by design.
- **Lighthouse and JS:** numbers are in `Motion.md`. All four categories scored 100 (localhost).
- **Layout** at 320, 375, 390, 768, 1024, 1280, 1440 and 1920px:
  - No horizontal overflow and no clipped text.
  - Sticky bands release by sliding under the header (z-index 40 over 10, solid background); they never overlap visibly.
- **External links:** 20 of 21 return 200.
  - LinkedIn answers automated requests with 999 (its bot block), so it's unverified, not broken. Vedii should click it once.
  - No broken links.
- Added `README.md` and `docs/LAUNCH.md`.
- Audit tools (axe-core, Lighthouse) were installed in a temporary folder, not added to the project.

## 2026-12-09: Phase 5 step B re-checked (no code changes)
- Vedii re-sent the step-B brief. Everything it asks for was already in `0a10be9`, so no site code changed; the checks were re-run instead.
- Production build, Chrome:
  - 1440px: 19 items in 4 groups, 4 columns, 6 dividers, year "© 2026", no horizontal overflow.
  - Header Stack and Contact links both land 64px from the top.
  - 390px: 1 column, no overflow, the email wraps before "@".
- JS first load: 6 chunks. 150.2 KB transferred with gzip (local `next start`), about 127 KB with Brotli (what Vercel serves). Under the 150 KB budget on Vercel, but with no headroom if measured with gzip.
- Only console error: `/favicon.ico` 404. Open question: favicon.
- `.playwright-mcp/` (browser-check output) added to `.gitignore`.
- Lint and build pass.

## 2026-12-09: Phase 5 step B refined (dividers, Tech Stack, Contact, footer)
- This answers the step-B open question: Vedii specified step B, so the early build was refined to the new spec rather than rebuilt. My Story untouched.
- **Dividers:** the centre diamond is replaced by the preloader's one-stroke lotus, scaled to about 26px, in Petal Dust with a faint Powder Rose fill. The arms (Pomelo Olive) now start beside the lotus.
  - New CSS `.draw-path-early` draws the lotus over the first 40% of the divider's range; `.draw-path-late` grows the arms over the last 70%. Both are driven by the same `--p` from `ScrollVar`.
  - Six dividers sit between Hero / Work / Minor / Pengu / Story / Stack / Contact.
- **Tech Stack:** label "Tech Stack" + heading "Tools I reach for."; columns 4 at `lg`, 2 at `md`, 1 on mobile, with a motif above each group label.
  - Motifs redrawn as one family: dotted ring + centre bindu, with 3 / 4 / 5 / 6 petals.
  - `content/stack.ts` now throws at build time if the total isn't 19.
- **Contact:** lotus line drawing, large heading, the email as the biggest link (`text-h2` on desktop, breaks before "@" on phones), then GitHub and LinkedIn (`text-h3`). There's no underline until hover or focus, when an Amaranth underline appears.
  - The section has a minimum height of `100svh − 4rem`, so the Contact anchor can reach the top on phones (it landed at 113px before).
- **Footer:** the border is replaced by a thin Pomelo Olive line with two dots and the preloader lotus at its centre. The rest is unchanged: lotus mark, "© {year} Bedantika Mondal" (year computed through a `"use cache"` component), social links, Back to top.
- **JS:** about 150 KB transferred, right at the 150 KB budget, and unchanged by this step (all four parts are server components; the dividers reuse `ScrollVar`).
- **Verified** (production, Chrome, 1440, 1024 and 390px):
  - 19 stack items; columns 4 / 4 / 1 (1024px counts as `lg`). Six dividers.
  - Divider progress follows the scroll (0.25 → 0.5 → 0.875 → 1); at 0.5 the lotus is fully drawn and the arms are about 30% grown.
  - Every header anchor lands 64px from the top. Reduced motion: no `--p` set and the dividers are fully drawn. CLS 0. Lint and build pass.

## 2026-12-09: Phase 5 step A: My Story rebuilt as a scroll timeline
- Vedii split Phase 5 into step A (My Story) and step B (dividers, Tech Stack, Contact, footer). Step B was already built and pushed in `bbc494f` before the split. I left it untouched and recorded it as "built early" in Phases.md. (Resolved later the same day: Vedii specified step B; refined, not removed.)
- New structure, our own wording and art:
  - Desktop: sticky left column with label "My Story", heading "The journey so far.", a huge year (Cormorant 600, lining figures, `clamp(8rem,12vw,13rem)`, Wineblossom), the date range in small italic, and an "01 / 03" counter with a Petal Dust bar.
  - Right: an Olive Grove vine spine, a sliding Petal Dust `LotusBud` marker, and three chapters (date in Cormorant small caps, title, subtitle, two bullets, links).
  - Mobile: year, date and counter in a sticky band under the header; the vine on the left edge.
- `StoryTimeline` (client) runs one `useScroll` over the chapter list with a 55% "reading line":
  - The stem's `stroke-dashoffset` follows progress, and the marker's `translateY` puts its base on the stem tip.
  - The marker blooms (petal `rotate` via `--p`) over the first 20% of each chapter and closes over the last 20%; it stays open in the last chapter.
  - The year and date cross-fade (opacity). The counter text swaps and the bar uses `scaleX`.
- Dimming: inactive chapters swap instantly to Marsala (6.3:1 on Ivory Bloom), with no opacity dimming and no colour animation. Active: Wineblossom headings, Espresso text, Amaranth dates.
- Static (no JS, reduced motion, before hydration): every chapter at full strength, full vine, a small open lotus at each node, no marker, year 2025, counter "3 chapters".
- Lora has no small caps (checked the font's features) but Cormorant does, so the date ranges use Cormorant.
- Removed `StoryLotus` (old design). The dividers still use `ScrollVar`.
- JS: about 150 KB transferred (was 148), right at the budget.
- Verified (production, Chrome, 1440px and 390px):
  - Year 2025 → 2026 → 2026, date ranges and counter 01 → 03 / 03 follow the chapters.
  - Exactly one chapter is at full strength; the stem offset falls with the scroll; the marker is half open on entering a chapter and fully open by mid-chapter.
  - CLS 0. The reduced-motion and no-JS HTML have everything (heading, "3 chapters", all facts, Kaggle links) with no dev tags. Lint and build pass.

## 2026-12-09: Phase 5 (My Story, dividers, Tech Stack, Contact, footer) built
- **My Story:** three chapters from Vedii's facts (`content/story.ts`), each tagged "from Vedii, confirm" in dev only.
  - Education: Techno India University, B.Tech CSE (AI/ML), Aug 2025 to Aug 2029, CGPA 9.1 / SGPA 9.16, 9.04.
  - Gemma buildathon: GDG TIU, July 24–25, 2026, team The Orchestrators, 2nd runner-up, role = demo video and pitch speech. Kaggle winners and writeup links.
  - Hackrit: GDG TIU, Sept 10–11, 2026, 24-hour on-campus, participated.
  - Certificate links: dev-only TODOs, left out of production until the files arrive. No other achievements claimed.
- **Vine:** one slender stretched stem, plus three original lotus nodes (five fanned petals, spiral tendril, teardrop leaves, dots) in the spirit of the reference; not traced. No cards, no "Continued" control.
- **Mechanism:** new `ScrollVar` writes scroll progress to the CSS variable `--p`; CSS turns it into `stroke-dashoffset`, petal `rotate` and dot `opacity`. Unset `--p` = 1, so no-JS and reduced-motion views show the full vine, open lotuses and drawn dividers. The lotus is scroll-linked (closes when scrolling back up); Motion.md is updated, replacing "animates once".
- **Dividers:** six `AlponaDivider`s (Pomelo Olive, our own design), replacing the old border lines between major sections.
- **Tech Stack:** 4 groups and 19 `Tag`s, each group with its own `StackMotif`.
- **Contact:** heading + three large Cormorant links. The email breaks only before "@" (`<wbr>`) on phones.
- **Footer:** lotus mark, "© 2026 Bedantika Mondal" (full name for the copyright line), Email / GitHub / LinkedIn, Back to top (`#top`). The year uses a `"use cache"` component, because Next 16 Cache Components refuses a bare `new Date()` while prerendering. The page stays static.
- `SectionStub` deleted. The lotus path moved to `components/illustrations/lotus.ts` and is shared by the preloader and the footer.
- **JS:** about 148 KB transferred, the same as after Phase 4.
- **Verified** (production build, Chrome, 1440px and 390px):
  - The vine is part-drawn as the story enters and the lotuses open in turn; dividers draw on scroll.
  - 19 stack items. All header anchors land 64px from the top, and Back to top returns to 0. CLS 0.
  - Reduced motion: no `--p` anywhere and no progress line. No-JS HTML: all story, contact and footer text, no tags.
  - Lint and build pass.
- Not checked: whether the Kaggle links resolve (not fetched); real-device scroll smoothness.

## 2026-12-09: Phase 4 (Selected Work scroll chapters) built
- Certificates: no separate section. Plain links to BedantikaMondal-Buildathon and BedantikaMondal-Hackrit go in My Story chapters 2 and 3 (Phase 5), as TODO until Vedii sends the files. No Certificates remnants are left in nav or docs.
- Built:
  - `SelectedWork` + `WorkChapter` ×5. Number and title stick: a left column at `md+` (`top-28`), a band under the header on mobile. Area, tagline, Luma's "Status:" box, the five fields, an original `ProjectMark` and GitHub/Live buttons each reveal on scroll.
  - `MinorWorks`: two editorial rows with text links.
  - `FunProject`: Pengu on Honey Oatmilk, with an original `PenguMark` and Live/GitHub buttons.
  - `ScrollProgress`: 2px Petal Dust line.
  - `SectionStub` (full height) for #story, #stack and #contact, so every header link and the View work / Contact buttons land on a section.
- Motion: `useScroll` with direct style writes rather than `<motion.div>`. `<motion.div>` measured +41 KB gzip; direct writes measured +5 KB. Details in Motion.md.
- JS budget: about 148 KB transferred. The framework baseline is 178 KB (re-gzipped), so the 150 KB target is tight before any of our code. Noted in Motion.md.
- Production omits unknown (TODO) fields, while dev shows them dashed: 16 TODO tags, 20 draft tags and 3 Phase-5 stub tags on the dev page, none in production.
- Project numbers use lining figures (`lining-nums`); Cormorant's default old-style "01" read as "OI". The Pengu beak uses the line colour because Peach Fuzz is reserved.
- Alpona dividers moved from Phase 4 to Phase 5 (built with the vine).
- Verified (production build, Chrome): sticky headers hold, reveals follow the scroll, all anchors land 64px from the top, CLS 0 at 1440px and 390px. Reduced motion: every block at opacity 1 and no progress line. No JS: all content is in the HTML with no inline hiding. Lint and build pass.
- Not checked: whether the five live project URLs respond; real-device scrolling smoothness.

## 2026-12-09: Phase 3 hero copy after the content merge
- Hero order: "Bedantika Mondal" (h1) → "Vedii · creative developer" (italic lead) → "Built to think. Made to feel." (Cormorant 600, `text-h3`) → "CSE student specializing in AI/ML." The positioning-line placeholder is gone: the tagline and role fill that slot. The only dev TODO tag left in the hero is on Resume.
- `content/site.ts` now holds the email, GitHub and LinkedIn links. Nav is Work, Story, Stack, Contact.
- Rechecked: lint and build pass; CLS 0 and the portrait still appears last at 1440px and 390px.

## 2026-12-09: Content merge (docs)
- Kept: Cormorant Garamond headings, Lora body, current palette tokens. No dark mode yet, but colours stay semantic tokens. Motion is the only animation library (no GSAP). One long scroll with no click-to-reveal, carousels or flip cards.
- New copy: tagline "Built to think. Made to feel."; role "CSE student specializing in AI/ML". Voice: warm, specific, short, no buzzwords.
- **Section order:** Hero, Selected Work, Minor Project Works, Fun (Pengu), My Story, Tech Stack, Contact, Footer.
- **Selected Work:** Finora, Veyra, Aptly, Nikot-e-Metro, Luma. **Luma is back** (this reverses the earlier "Luma replaced by Pengu"); Pengu moved to its own Fun section. Finora's area is "AI / multi-agent systems", and the honest-role rule stays.
- **Luma checked against the repo:** the README says Gemini, RAG, extraction, AI quizzes and computed mastery are not implemented, and `TutorView` reads mock data. Copy describes these as planned only.
- **Minor Project Works:** Chroma Lab and Itera, with summaries and stacks drafted from their READMEs (marked). Itera's README still says "No deployment has been created", but a live link exists, so the README may be out of date.
- **Tech Stack:** 19 items in 4 groups (`docs/Content.md`). These are Vedii's skills, not this site's dependencies.
- **Contact:** bedantikamondal28@gmail.com, GitHub, LinkedIn (now supplied, no longer drafts); heading "Have something in mind? Let's make it real."; no form; minimal footer with back-to-top.
- No fake screenshots: abstract original illustrations or labelled placeholders.
- **Certificates dropped** from v1 because they aren't in the new order. Nav is now Work, Story, Stack, Contact.
- Phases: Phase 4 = Selected Work chapters + Minor + Fun + progress line + dividers; Phase 5 = My Story + Tech Stack + Contact + footer.

## 2026-12-09: Hero portrait added
- Vedii's photo arrived as `ProfilePic.jpg` in the project root (JPEG, 2304×4096, 3,262,209 B, no GPS data). Moved the original to `images/originals/profile.jpg`, **git-ignored** (camera EXIF; stays out of the build and the public repo). Site copy: `public/images/profile.jpg`, 675×1200 (same 9:16, no crop), JPEG q82 progressive, 113,703 B, metadata removed.
- Hero uses `next/image` with `width={675} height={1200}`, `sizes`, and `preload`. That's Next 16's name for the deprecated `priority` prop, and it emits a `<link rel="preload">`. The 4:5 frame crops on screen only (`object-cover`, `object-[50%_18%]`).
- Verified: the image loads during the preloader but stays at opacity 0 until the portrait step (after the name); CLS 0 at 1440px and 390px; lint and build pass.
- Open: if the original should be kept in git (for example in a private backup), say so; right now it exists only on this machine.

## 2026-12-09: Phase 3 hero updated to the full name
- Hero h1 is "Bedantika Mondal" (`site.fullName`), with "Vedii · creative developer" (`site.tagline`) in italic lead under it. `site.role` removed. Page title "Bedantika Mondal · creative developer".
- The hero is now a full-height chapter (`min-h-[calc(100svh-3rem)]`, content centred vertically) to match the continuous-scroll layout.
- Rechecked against the production build: intro reaches `done`; CLS 0 at 1440px and 390px; the name wraps to two lines at both widths; lint and build pass.

## 2026-12-09: Works and scroll layout (docs)
- Hero heading is now **"Bedantika Mondal"** with the line **"Vedii · creative developer"** under it. Full name in metadata; "Vedii" is the friendly name elsewhere. The role-line TODO is closed (the line under the name replaces it).
- Selected Work is now five projects in this order: **Pengu, Finora, Veyra, Nikot-e-Metro, Aptly**, each with GitHub and Live links (`docs/Content.md`, `content/work.ts`). **Luma removed**, replaced by Pengu.
- **Finora:** team project, Build with Gemma buildathon, 2nd runner-up. The repo is a teammate's. Vedii's contribution was the **demo video and pitch speech, not engineering**. Copy must never claim the code; its field label is "What the team built".
- Drafted fields from public READMEs (Finora, Veyra, Aptly), each marked "draft from README, confirm" (`draft: true` in code). Pengu and Nikot-e-Metro have no README, so their fields stay TODO. GitHub and LinkedIn profile links were drafted from the Aptly README.
- **Layout: one long, continuous scroll.** Every section is a full-height chapter. No tabs, carousels, click-to-reveal or modals; the only clicks are links and buttons. A thin Petal Dust scroll-progress line runs at the top.
- Selected Work chapters: sticky number + title, details and GitHub/Live buttons revealed with Motion `useScroll` (transform and opacity). My Story: one long vine drawn on scroll. Reduced motion and no-JS: all content visible, no scroll-linked movement. Spec in `Motion.md`.
- Phases: Phase 4 = Selected Work scroll chapters (plus scroll progress, Certificates, Contact, dividers); Phase 5 = My Story.

## 2026-12-09: Phase 3 (Preloader and hero) built
- Hero: "Vedii" in Cormorant 600 `text-hero`; role and positioning placeholders (`content/site.ts`), tagged "TODO: ask Vedii" in dev only via `components/ui/Todo.tsx`; portrait placeholder frame (Chalk border, radius md, 4:5, Honey Oatmilk); buttons View work (primary, #work), Resume (secondary, href "#" until the PDF arrives), Contact (secondary, #contact).
- Page title "Bedantika Mondal · Vedii" (full name supplied by Vedii for metadata).
- Header: skip link ("Skip to content" → `#main`) + sticky nav with Work, Story, Certificates, Contact. **The anchor targets don't exist yet** (sections come in Phases 4 and 5), so those links don't scroll anywhere for now. `scroll-padding-top: 4rem` for the sticky header; smooth scroll only without reduced motion.
- Preloader: pure CSS keyed on `html[data-intro]`, started by an inline script before first paint (once per session via `sessionStorage`, never with reduced motion or without JS). One-path lotus, Petal Dust stroke draw 1.5s, Powder Rose fill to 30%, fade out 2.2 to 2.6s; name 2.4s, text 2.65s, portrait 2.9s; settled ~3.5s. Skip button from 1s. **The Motion library is not used** (a fixed timeline doesn't need it); it is still installed for later scroll work.
- `<html suppressHydrationWarning>` because the script sets `data-intro` before hydration. The script lives in `components/motion/intro-script.ts`, not in the client component, since a `"use client"` module can't hand a plain string to a server component.
- Verified in Chrome (DevTools protocol, production build): real-time event order draw → fill → fade → name → text → portrait, state becomes `done`; Skip at 1.2s fades in 250ms and reveals at 0.1/0.25/0.4s; a same-session reload shows no preloader; **CLS 0** at 1440px and 390px; reduced motion shows the hero immediately; with all scripts stripped the hero shows and the preloader stays hidden. Mid-preloader screenshots confirm the portrait is hidden.
- Lint and build pass.

## 2026-12-09: Letter ornaments deferred
- Decision (Vedii): **shelve the letter ornaments and the hero flourish, revisit after launch.** They are removed from all phase tasks and "done when" checks, and marked deferred in Design, Motion, Phases, Architecture and Rules.
- Code kept, unused, with a "DEFERRED" header comment: `components/illustrations/ornaments.tsx`, `components/typography/OrnamentedHeading.tsx`, `content/ornaments.ts`. Nothing imports them. The full spec (sizes, measured placements, visibility rule, fallbacks) sits at the end of `Design.md` under "Deferred: letter ornaments".
- Headings are plain Cormorant Garamond 600 (`SectionHeading`, a plain `h1` for the hero name).
- `/type-specimen` now shows plain headings on Ivory Bloom and Wineblossom, a short deferred note, the Lora vs Source Serif 4 comparison and the UI primitives.
- Hero timeline shortens without the ornament step: name at ~2.4s, portrait at ~2.9s, settled ~3.5s (was ~4.2s).
- Unchanged: lotus preloader, alpona section dividers, My Story vine with one lotus per chapter, palette, Cormorant headings, Lora body.

## 2026-12-09: Ornament retune (more visible)
- Placements are now measured. Each letter was rendered at 400px, its counter extracted from pixels, and the real ornament paths traced against the outline (numpy/scipy in a scratch venv, not a project dependency). Method and numbers are in `Design.md`, "Positions".
- `V` bud: 0.17 → **0.34em** (2×) at 55%, 28.5%; clearance 0.059em.
- `d` bloom: moved to the **centre of the bowl** (45.6%, 61%; it was at 36%, left of centre). Grown 0.14 → **0.20em**, the largest that clears the bowl's sides, so 1.4×, not the 2× asked for.
- `o` bloom (section titles): 0.15 → **0.21em** (1.4×). The asked-for 1.5× (0.225em) leaves under 1px at h2 size, which reads as touching.
- Strokes: hero ornaments 1 → 1.5px, flourish 1.5 → 2px, section-title ornaments 1.25px. Flourish 40% → **50%** of the name width (max 400px; 240px below 640px).
- Letter wrapper forced to line-height 1, so one map works for hero (lh 1) and h2 (lh 1.1).
- **Visibility rule retuned:** show where an ornament renders at 8px+ *and* keeps a 1px+ gap. Hero: V always, d from 640px (unchanged mobile fallback). Section titles: from 1080px wide (was hidden only below 640px but too small; now larger and shown wherever the gap holds). `mobile` prop replaced by `hideBelow`.
- Checked by 2× captures of `/type-specimen` at 1440px, 900px and 390px wide.

## 2026-12-09: Font decision (replaces all earlier font decisions)
- Headings: **Cormorant Garamond 600 to 700**, from local woff2. Real capitals, so headings are mixed or title case.
- Body, captions, nav, buttons, labels: **Lora**, via `next/font/google` (self-hosted at build time). Body is 18px, weight 400, line-height 1.7.
- Rules.md now allows Google OFL fonts through `next/font/google`. No runtime CDN links.
- The earlier display-font candidates were removed completely: files, loading code, the dev-only page mechanism, the build guard, the `.gitignore` rule and all doc mentions. Their licence questions are closed as no longer applicable.
- Size and weight rules relaxed: the 18px minimum and weight 500+ rule is gone, and Tailwind's default font weights are back. The minimum for any text is 16px (`text-xs` / `text-sm` still removed; new scale in `Design.md`).
- Cormorant converted to Latin-subset variable woff2 with fonttools `pyftsubset` (full 300 to 700 axis, all layout features): 66.8 KB + 49.9 KB italic = **116.6 KB**, under the 150 KB target. OFL, no Reserved Font Name, so subsetting is allowed. Originals moved to `fonts/cormorant-garamond/source/`, outside `public/`, so they are not in the build. `public/` no longer exists.
- Fixed a Phase 2 bug: the body font size was set on `html`, which made 1rem 18 to 20px instead of 16px. It is now set on `body`.
- Ornaments: the five own-drawn ornaments are unchanged and remain our own artwork. There is now **one placement map** for Cormorant (`content/ornaments.ts`) and a static `OrnamentedHeading` (`components/typography/`). It gives screen readers a plain-text copy, uses 1px strokes inside headings, keeps only the first ornament below 640px, and can hide a heading's ornaments entirely on mobile.
- Tuned on `/type-specimen` with 2× headless-Chrome captures at 1440px and 390px: `V` bud (54%, 32%, 0.17em), `d` bloom (36%, 62%, 0.14em), `o` bloom (50%, 64%, 0.15em). None touch the letter outline. The `e` eye proved too small (an ornament reads as a comma), so it was dropped. Sample hero "Vedii" uses V + d; "Selected Work" and "My Story" use the `o`, hidden on mobile.
- `/type-specimen` is now a normal route (`page.tsx`), unlinked and noindex. Shows ornamented headings on Ivory Bloom and Wineblossom, 12rem close-ups, the ornament set, Lora vs Source Serif 4 at 17/18/20px, and the UI primitives. Source Serif 4 loads only on that page.
- Headings use `font-heading` (was `font-display`). Buttons are Lora 18px 600; tags and captions are Lora 16px.

## 2026-12-09: Phase 2 (Design tokens) built
- `app/globals.css`: Tailwind v4 `@theme` with the 27 colours, semantic aliases, type scale, radii and shadow. Tailwind default colours, radii, shadows and font families removed. Page is Ivory Bloom with Espresso text.
- Ornaments: `components/illustrations/ornaments.tsx` with Bud, Bloom (optional fill), Tendril, Bindu, Flourish. Static, `aria-hidden`, `currentColor`, non-scaling strokes, hidden in forced-colours mode. Stroke-draw and the 8px minimum rule come in Phase 3.
- UI primitives in `components/ui/`: Container, Button (primary / secondary / onDark; `<a>` with href, `<button>` without), Link, Tag, SectionHeading.
- Checked by headless-Chrome screenshot of `/` and `/type-specimen` in dev. Lint and build pass.

## 2026-12-09: Phase 1 (Setup) done
- Vedii confirmed Amaranth as the body-size accent colour.
- Vedii accepted the ~4.2s hero timing for now.
- Scaffolded with `create-next-app --empty` (TypeScript, Tailwind v4, ESLint, App Router, no `src/`, no React Compiler, no AGENTS.md). Next 16.5.1, React 19.3.1, Tailwind 4.3.3. Added `motion` (^15.0.2) as the only extra dependency.
- Kept scaffold defaults Cache Components and Partial Prefetching on. Tailwind runs through the Turbopack loader in `next.config.ts`; there is no PostCSS config.
- Cormorant Garamond files received (OFL, variable and static, weights 300 to 700).
- `npm run build` and `npm run lint` pass. Placeholder home page only.
- Empty folders from the planned structure are not created; each appears with its first file.

## 2026-12-09: Design system revision
- Palette expanded to 27 named colours (see `Design.md`). Only these may be used. Tailwind defaults removed with `--color-*: initial`.
- Roles: backgrounds Ivory Bloom, Honey Oatmilk, Chalk, Waterlight. Dark/text Espresso, Rose Ink, Wineblossom, Cacao Bark. Lotus/accents Petal Dust, Thulian Pink, Amaranth, Powder Rose. Leaf/water details Olive Grove, Pomelo Olive, Brook Green. The other 12 colours are tokens with no role yet.
- Contrast computed for every text/background pair in the role groups and recorded in `Design.md`. Key results: Petal Dust 4.0:1 on Ivory (large only); Amaranth passes AA on all light backgrounds, so it is the body-size accent text colour; Powder Rose is never text on light.
- Tailwind v4 decided (CSS `@theme`, kebab-case tokens, no config file).
- Signature detail: own lotus/alpona letter ornaments (bud, bloom, tendril, bindu, flourish), stroke-drawn, on 2 to 3 hero name letters plus a flourish, and 1 letter per H2. Fallbacks for mobile, reduced motion, no JS, forced colours, font not loaded. Spec in `Design.md`, timing in `Motion.md`.
- Supersedes the first palette from the earlier entry. (Typography is superseded by the font decision above.)

## 2026-12-09: Initial decisions
- Stack fixed: Next.js (App Router) + TypeScript, Tailwind CSS, Motion (framer-motion), deploy on Vercel.
- No other dependencies without asking Vedii.
- Theme: lotus and alpona, editorial feel.
- Colour mix target: 60% light, 30% wine and ink, 10% rose.
- Sections (v1): Preloader, Hero, Selected Work (5 cases), My Story (3 chapters), Certificates, Contact.
- My Story: 3 chapters only (Education, Build with Gemma buildathon, Hackrit), one continuous vine, one lotus per chapter.
- Preloader plays first; hero portrait appears after it. Reduced motion skips the preloader.
- Unknown facts are marked `TODO: ask Vedii`. Nothing invented.

## Changes log
- 2026-12-10: Commit "feat: V2 Phase 03 creative lab, story, stack, contact" (waiting for Vedii's review).
- 2026-12-10: Commit "feat: V2 Phase 02 pinned project gallery" (waiting for Vedii's review).
- 2026-12-10: Commit "feat: V2 Phase 01 essential fixes" (waiting for Vedii's review).
- 2026-12-10: Commit "feat: hero name with the landscape photo in the letters".
- 2026-12-10: Commit "feat: lotus-bloom theme transition" (waiting for Vedii's review).
- 2026-12-09: Commit "feat: glowing pearl at the lotus orbit centre" (pushed after Vedii's OK on the 3-frame strip).
- 2026-12-09: Commit "feat: lotus burst into a scroll-linked orbit, smooth petals" (pushed after Vedii's OK on the 6-frame strip).
- 2026-12-09: Commit "fix: lotus outline rims and visible pink gradient".
- 2026-12-09: Commit "fix: Phase 8 loading page after video review" (pushed after Vedii's OK on the 5-frame strip).
- 2026-12-09: Commit "feat: Phase 8 rework, 3D lotus loading page" (pushed after Vedii's OK on the screenshot strip).
- 2026-12-09: Commit "feat: Phase 8 3D hero lotus (three.js in a worker)".
- 2026-12-09: Commit "feat: certificates in My Story (metadata stripped)" (pushed after Vedii's OK).
- 2026-12-09: Commit "feat: remove resume, drop JSON-LD, no location".
- 2026-12-09: Commit "feat: Phase 6 polish, SEO and launch checks".
- 2026-12-09: Commit "docs: Phase 5B re-check".
- 2026-12-09: Commit "feat: Phase 5B dividers, stack, contact, footer".
- 2026-12-09: Commit "feat: Phase 5A story scroll timeline".
- 2026-12-09: Commit "feat: Phase 5 story, dividers, stack, contact".
- 2026-12-09: Commit "feat: Phase 4 work scroll chapters".
- 2026-12-09: Commit "feat: Phase 3 hero copy from content merge".
- 2026-12-09: Commit "docs: content merge".
- 2026-12-09: Commit "feat: hero portrait".
- 2026-12-09: Commit "feat: Phase 3 hero with full name".
- 2026-12-09: Commit "docs: works and scroll layout".
- 2026-12-09: Commit "feat: Phase 3 preloader and hero".
- 2026-12-09: Commit "chore: defer letter ornaments".
- 2026-12-09: Commit "Retune ornaments: larger, measured placements, gap-based visibility".
- 2026-12-09: Commit "Switch to Cormorant headings and Lora body, tune ornaments".
- 2026-12-09: Commit "feat: Phase 2 design tokens, fonts, ornaments, ui primitives".
- 2026-12-09: Commit "chore: Phase 1 setup".
- 2026-12-09: Commit "docs: project documentation".
- 2026-12-09: Rewrote `Design.md` (palette, contrast tables, typography, ornaments). Updated Architecture, Rules, Phases and Motion to match.
- 2026-12-09: Created `CLAUDE.md` and `docs/` with PRD, Architecture, Rules, Phases, Design, Memory, Motion, Content.
- 2026-12-09: `git init` on branch `master`.

## Closed questions
- Licences for the earlier display-font candidates: no longer applicable (fonts removed).
- Main display font choice: closed. Headings are Cormorant Garamond.
- woff2 conversion: done for Cormorant (116.6 KB).

## Open questions (for Vedii)
- Body font: keep Lora, or switch to Source Serif 4 after comparing on `/type-specimen`?
- Roles for the 12 reserved colours, or leave unused.
- Keep or delete `/type-specimen` once fonts and ornaments are approved.
- Any Bengali text in headings? (Cormorant subset is Latin only.)
- Project details: confirm the README drafts (Finora, Veyra, Aptly, Luma, Chroma Lab, Itera); areas for Veyra, Aptly, Luma; results.
- Confirm the My Story facts (tagged "from Vedii, confirm").
- Confirm the meta description draft.
- Custom domain and GitHub repo name.
- Alpona motif: traditional pattern or custom drawing?

## Deferred (revisit after launch)
- Letter ornaments and hero flourish (spec and code kept; see `Design.md`).

## Decisions pending approval
- Phase 3 review: Vedii checks the preloader and hero. Phase 4 waits for the go-ahead.
- Body font: Lora in use; Source Serif 4 comparison still on `/type-specimen`.

## 2026-12-28: Assay added as project 01 (branch `assay-case-study`, committed, not pushed)
**Decisions (Vedii):** order Assay, Aptly, Veyra, Luma, Nikot-e-Metro, Finora; existing card and dialog, no new page; "Landing page" instead of "Live" for Assay only.
**Changes:** `content/work.ts` (entry, optional `liveLabel` and `study`), `ProjectCard` (study sections and captioned images; sticky dialog heading for all projects), `SelectedWork` (label), `WorkGallery` (count comes from the project list), `globals.css` (pin 350vh → 420vh), `public/projects/assay/`, docs. Existing `#work-N` links shift by one.
**Checked:** lint, build; pinned at 1440×900, 1280×720, 1024×700; 390×844 in both themes with reduced motion (dialog scrolls by keyboard, Escape returns focus). Toast figures matched the app on a database copy. Not checked: real phones, Safari, Firefox, screen reader.
**Open questions:** why Marqeta was left out of the Toast average (with it, the value would be lower); Assay category, role and status are empty.
