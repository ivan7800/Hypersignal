# HYPER SIGNAL 81 — Complete Edition 2.0
## Release acceptance — R15
Status: release candidate, not GOLD. No release tag is authorized until the remaining acceptance checks pass.

Candidate gameplay commit: a14efa9c2e405f589ef243c6d643e0788b164bb3
Verified evidence: [R15 Quality run](https://github.com/ivan7800/Hypersignal/actions/runs/47453225350), [merged PR #6](https://github.com/ivan7800/Hypersignal/pull/6).

| Check | Result |
| --- | --- |
| Node regression suite | PASS 115/115 |
| Authored campaign | PASS 50 independently simulated classic levels with ideal target tracking |
| Delayed/imprecise input calibration | PASS 50/50 relaxed, 50/50 balanced, 42/50 classic; 150 independent simulations |
| Renderer geometry | PASS 400 segments, 30 distinct enemy meshes |
| Chromium on local test server | PASS WebGL, keyboard, mode selection, difficulty persistence, pause, offline reload, standalone HTML |
| Emulated mobile | PASS touch controls and pause |
| Reproducible standalone | PASS |
| GitHub Pages R15 deployment | Pending confirmation at time of writing |
| Published browser acceptance | OPEN |
| Physical GPU / Steam Deck / controller | OPEN |
| Human difficulty and musical mix | OPEN |
| Visual comfort and artistic acceptance | OPEN |

## Manual acceptance procedure
1. Open https://ivan7800.github.io/Hypersignal/ on PC, close old game tabs first to allow the service worker to update. Confirm R15 in the footer. Start Normal / Equilibrado.
2. Play the first three levels without developer shortcuts. Record deaths, shield losses, responsiveness, readability, and any frustrating transitions. Repeat in Relajado if needed. Confirm late campaign difficulty with representative unlocked sectors (e.g. 20, 35, 50) and complete at least one full campaign for final acceptance.
3. Test a physical controller: steering, fire, jump, pause, menu navigation, disconnect/reconnect. On Steam Deck verify 1280×800 landscape with Balanced or Low graphics; record frame rate and frame pacing, including dense enemies and curved surfaces. Aim for stable 60 FPS on the target device; do not claim measured performance without a measurement.
4. Check audio at default music/effects levels, transitions, pause/resume and mute. Listen for clipping, excessive repetition or masking of gameplay cues.
5. On the published origin reload with network disabled after precache, then reconnect and verify normal update behavior. Verify persistence of difficulty, scores and campaign progress after closing/reopening.
6. Review visual readability on flat and circular surfaces and confirm stable-color mode is comfortable. Stop if visual discomfort occurs.

Record date, device, browser, commit/version, outcome, and defects for each manual check. Any blocker must be fixed and regression-tested before release. GOLD requires all acceptance checks complete and successful; automated tests do not replace physical play. Preserve R15 as the candidate until evidence supports release.
