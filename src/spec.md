# Specification

## Summary
**Goal:** Build an offline-first, browser-based 3D soccer game with same-device play (PvP) and an optional AI opponent, plus core menus and local persistent modes (team management, career, customization).

**Planned changes:**
- Implement the core 3D match loop: kickoff, timer, scoring, end-of-match flow, pause/resume, and an in-game HUD (score/time/pause).
- Add Three.js (React Three Fiber) rendering for a simplified pitch, goals, ball, and player avatars with a smooth gameplay camera tuned for mid-range devices.
- Implement simplified soccer physics/rules: movement, collisions, kick/shoot/pass behavior, goal detection, and out-of-bounds resets.
- Add match setup for same-device PvP and Human vs AI, with at least 3 AI difficulty levels affecting reaction/positioning/shooting.
- Create English UI screens: Home, Quick Match, Career, Team Management, Customization, Settings, and in-game pause menu.
- Implement offline local persistence for Team Management (squad, roles, formations, transfers, training/upgrades) and Career mode (schedule, results, standings).
- Implement customization for kits and basic stadium/pitch presentation (themes/colors/pattern presets) with persistence and match-time reflection.
- Add offline audio: SFX (kick/whistle/goal), music and SFX toggles/volume, and lightweight commentary-style callouts.
- Add an offline-first shell that caches required static assets so the app loads and is playable offline after the first successful load.
- Establish a consistent soccer-themed UI visual style (colors/typography/components) across all screens.
- Generate and include required static image assets under `frontend/public/assets/generated` and reference them in the UI.

**User-visible outcome:** Users can open Pocket Pitch, configure and play a simplified 3D soccer match (2 players on one device or vs AI) with HUD and pause, navigate core menus, manage a team and career season with saved progress offline, customize kits/stadium presentation, and experience basic audio—after first load the app remains playable without internet.
