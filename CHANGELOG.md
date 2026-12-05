# Changelog

## 2.0.0 GOLD — Complete Edition
- Owner-approved release based on R16, with unchanged game mechanics, content, visuals, audio and input mappings.
- Release identification, package version, scoped cache revision and standalone HTML synchronized.
- 121 automated tests and Chromium, Firefox and WebKit checks passed on R16; release CI revalidates the final build.
- Owner reports the game plays very well and explicitly requests GOLD. Specific physical-device, performance, musical and full-campaign human measurements remain unrecorded; see docs/ACCEPTANCE.md.

## R16 — Universal Compatibility
- Safe-area and dynamic viewport layout for touch devices; portrait/landscape status.
- Persistent touch visibility and size, controller action remapping, independent pointer tracking.
- Fullscreen feature detection and Apple web app metadata.
- Cross-engine browser checks and six new platform regression tests.
- Campaign, physics, difficulty and audio content unchanged.

## R15 — Final Polish
- Normal difficulty presets: relaxed, balanced (default), classic. Classic physics preserved; Pure and Endurance fixed to classic.
- Progressive speed caps, forgiving gate margins, longer damage immunity, shield recovery at quarter checkpoints.
- Separate Normal records per difficulty and shared campaign unlocks.
- Compact menu and difficulty HUD; avoid redundant gamepad text writes.
- Automated delayed-input campaign calibration and difficulty regression tests.

## R14 — Premium Arcade
- 21 individually authored enemy silhouettes replacing the shared procedural template; all nine original models retained.
- Local event-specific effects, armor indicators and sector-entry floor markers.
- Four regression tests covering geometry, silhouettes, effect bounds and unchanged simulation.
- No changes to campaign, collision rules, music or controls.

## R13 — Spectral Velocity
- Eight authored surface materials with distinct geometric markings instead of a uniform grid.
- Speed-dependent perspective shared by GPU and software, fixed in stable mode.
- Gate approach chevrons and additional ship facets.
- Added material, perspective and mesh regression tests; browser capture artifact.
- Campaign simulation and all encounter data unchanged.

## R12 — Quality Assurance
- Guard invalid time and controller input, terminal-state mutations and duplicate jumps.
- Fix inherited resolution keys and controller selection of unlocked levels.
- Pause and restore after WebGL context loss; reset input on finish/abandon.
- Offline shell URLs accept query parameters without crossing scope.
- Nine regression tests and Chromium smoke workflow (desktop, mobile, offline and standalone).

## R11 — Multiplatform & PWA
- Select connected gamepad; configurable deadzone and D-pad controls.
- Multi-pointer touch buttons, focus navigation and compact mobile layout.
- Persistent resolution profiles, fullscreen and install controls.
- Scope-isolated offline cache and updated standalone build.
- Physical device and published offline acceptance still pending.

## R10 — Arcade Modes
- Normal conserva selección y progreso de R9. Pure y Endurance encadenan sectores desde el primero, acumulando puntuación y escudos.
- Endurance empieza con tres escudos y elimina los dos tipos de recuperación.
- Estadísticas y cinco logros independientes por modo, récords separados, menú y opción de abandonar una partida.
- Diez nuevas pruebas de los modos; PWA actualizada.

## R9 — Psychedelic Soundtrack
- 50 levels, 8 environment families, 30 enemies, 12 power-ups, 25 procedural music cues and 21 sound effects.
- Migrated the original game and automated tests to Hypersignal main. Standalone HTML retained.
- Added GitHub Pages deployment gated on Node tests. Pages activation requires repository settings.
- Next: R10 Arcade Modes.
