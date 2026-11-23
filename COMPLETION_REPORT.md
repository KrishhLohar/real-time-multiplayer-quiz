# Actual completion and handover — Quiz Rooms

Prepared 23 November 2026. Local release 1.0.0. Implementation verified; final owner acceptance pending.

## Delivered

React/TypeScript frontend and Node/WebSocket backend with room creation/joining, host-controlled rounds, synchronized questions/results, server-enforced deadlines, one-answer scoring, late/stale/invalid rejection, disconnect/closure handling and in-memory room isolation. Three original questions; twenty seconds; 100 points per correct answer.

## Actual verification

Node v24.22.3 and npm 11.6.2 on macOS. TypeScript and Vite production builds passed. 7 Vitest tests passed with zero failures. The committed verification/tests.json is an execution record, not a test plan. Dependency findings are recorded in verification/dependency-audit.json. Tests cover complete three-round scoring, duplicate/stale/late/out-of-range answers, hidden answer key, host authorization, room isolation, host/player disconnects, join/name/membership/phase validation, timer expiry and real WebSocket malformed-message/broadcast behavior.

## Actual browser walkthrough

Created room 742222 with a host and two distinct player tabs in the in-app browser. Completed all three rounds: Alice answered all correctly (300 points), Bob answered two correctly (200 points). The host, Alice and Bob showed the same final leaderboard. Answer controls locked after submission. Screenshot: docs/preview.jpg. Server edge cases were verified by automated state-machine and real WebSocket tests.

## Operation and handover

Follow README for clean installation, build, start and stop. Source and lockfile are supplied; run.sh and a Project Files .command launcher are supplied. Runtime data is local. Preserve the original master handbook; use this separate report for actual evidence. CI is prepared; inspect the GitHub Actions tab for actual remote results after publication. No public hosting or owner acceptance is claimed.

## Limits

Localhost deployment, no accounts/persistence/rejoin into a started game. Restart clears rooms. Disconnects retain started-game scoreboard entries; a disconnected host ends the room. Rate and size limits are implemented; production abuse resistance and internet hosting are outside this release. Browser UI walkthrough used three local tabs, not remote-network devices.

## Final acceptance

Pending owner's independent walkthrough and explicit decision. No license has been selected for owner code; third-party license terms remain applicable. Repository access transfer/revocation is unnecessary while the repository stays owned by the owner's account.
