# Specification

## Summary
**Goal:** Make match controls responsive (touch + keyboard) and update the match presentation to a village-style stadium with improved pitch, environment, and player visuals.

**Planned changes:**
- Wire the existing touch joystick input into in-match player movement so the controlled player moves continuously while held and stops quickly on release, and ensure movement is disabled while paused/end screen.
- Update keyboard controls (same-device PvP) so current input state drives in-match player movement, and disable keyboard movement while paused/end screen.
- Map on-screen action buttons A, B, and C to distinct in-match actions with visible effects, including proper press/release handling, and disable actions while paused/end screen.
- Replace the pitch/field surface visuals with a village-ground look (mixed soil + patchy grass) while keeping field markings visible.
- Add simple low-poly “poor people’s houses” around all sides of the pitch to create a village stadium feel, without affecting ball/player physics and keeping performance reasonable.
- Replace current in-scene player visuals with realistic human player models for all players on both teams.
- Ensure the project compiles and runs end-to-end with these gameplay and visual updates applied (frontend + backend).

**User-visible outcome:** In a Quick Match, players move reliably via the on-screen joystick (touch) or keyboard (PvP), A/B/C trigger visible in-match actions, and the match is presented in a village stadium with a mixed soil/grass pitch, surrounding low-poly houses, and realistic-looking human player avatars.
