# Quiz Rooms

Working implementation of portfolio Project 8. React/TypeScript frontend; Node.js and WebSocket backend.

## Install and run

Use Node 24.15+ (24.x) or Node 26+. Exact dependency versions are pinned in `package-lock.json`.

```sh
npm ci
npm test
npm run build
npm start
```

Open http://127.0.0.1:8088. `Ctrl-C` stops the server. `./run.sh` builds and starts the application and can use the locally supplied Node runtime in this workspace. Development: `npm run dev`. Do not start two instances on the same port. Install/build needs internet; the built application works locally without external services.

## Features and use

Enter a name to create a host room. Open two more tabs, enter distinct player names and the room code, and join. Host starts the quiz, may reveal a round early, then advances. There are three original questions, twenty seconds per question and 100 points per correct answer. All connected clients receive the same authoritative state version. Answers lock after one valid submission; server rejects duplicate, stale, late and invalid choices. Scores and the answer key stay hidden until results.

The host can end a room. Host disconnect ends that room for everyone. A player disconnect is shown; lobby players are removed, while started-game records remain for the scoreboard. Reconnection into a started game is outside this release: join a new lobby. Server restart loses all in-memory rooms. Refresh disconnects the current socket. No accounts, database or persistence.

Limits: 12 players/room, 100 rooms, 200 connections, 4096-byte messages, 60 messages per 10 seconds per connection, rooms expire after two hours. Localhost only. Public hosting requires TLS, access/abuse controls and an origin policy appropriate to that deployment.

## WebSocket protocol

Same-origin WebSocket connection to `/`. Send JSON messages: `create {name}`, `join {code,name}`, `start`, `answer {round,choice}`, `reveal`, `next`, `leave`, `close`. `type` identifies the action; round and choice are zero-based integers. Only the host may start/reveal/advance/close. Responses: `state` with code, role, version, phase, current question, deadline, serverTime, players and own answer; `error {message}`; `closed {message}`. Server serializes transitions in its event loop and checks the deadline at receipt time. `GET /health` is available for local readiness checks.

## Verification and maintenance

`npm test` runs focused unit/integration tests; `npm run build` checks TypeScript and produces `dist/`. The completion report records browser demonstrations and limits, rather than claiming all possible browsers/platforms are proven. CI configuration is prepared; no remote CI or GitHub publication is claimed before an actual run. No license has been selected for owner code. Third-party dependencies retain their own licenses. Do not commit node_modules, drafts, private data or runtime logs.

## Actual frontend

![Verified browser preview](docs/preview.jpg)
