# Architecture

This map covers the todo demo app, not the factory internals. The maintainer confirmed the Node preset and the "Layered Node app, zero dependencies" shape (`package.json`, `.github/factory/presets/node/manifest.json`).

## Layers

- Keep startup and environment configuration in `backend/server.js`; it calls `createApp()` and listens on `PORT`, defaulting to 3000 (`backend/server.js`).
- Keep HTTP routing, validation, static-file serving and instance-local todo storage inside `createApp()`; the current app has no separate store module (`backend/app.js`).
- Keep browser HTTP calls, event handlers and DOM updates in `frontend/app.js`; it communicates with the backend through `/api/todos`, not backend module imports (`frontend/app.js`).
- Keep counting and summary text independent of DOM and network APIs in `frontend/logic.js`; load it before `frontend/app.js` so the browser can call `summaryText` (`frontend/logic.js`, `frontend/index.html`).
- Keep page structure in `frontend/index.html` and styling in `frontend/styles.css` (`frontend/index.html`, `frontend/styles.css`).
- Treat the factory as tooling, separate from the app: its workflows, cockpit, scripts and operator docs have their own rules (`.github/instructions/factory.instructions.md`).

## HTTP API contract

Todos have the JSON shape `{ "id": 1, "title": "Write tests", "done": false }`. Creation assigns the ID and trims the title (`backend/app.js`, `backend/app.test.js`).

| Request | Current behavior | Source |
|---|---|---|
| `GET /api/todos` | 200 with the todo array in insertion order. | `backend/app.js` |
| `POST /api/todos` | 201 with the created todo; a missing, blank or non-string title returns 400 with `{ "error": "title is required" }`. | `backend/app.js`, `backend/app.test.js` |
| `PATCH /api/todos/:id` | 200 with the todo; changes `done` only when the supplied value is boolean, otherwise leaves it unchanged. Does not change the title. | `backend/app.js` |
| `DELETE /api/todos/:id` | 204 with no body; deleting the same ID again returns 404. | `backend/app.js`, `backend/app.test.js` |
| Missing positive numeric ID | 404 with `{ "error": "Todo not found" }`, before method dispatch. There is no single-todo GET route: GET on an existing ID returns 405. | `backend/app.js` |
| Unsupported method on the collection or an existing todo | 405 with `{ "error": "Method not allowed" }`. | `backend/app.js` |
| Unmatched API path | 404 with `{ "error": "Not found" }`. | `backend/app.js` |

The `:id` route accepts digits only. Zero is treated as a collection request because dispatch checks the parsed ID's truthiness; it is not a separate todo (`backend/app.js`).

Only GET requests to `/`, `/app.js`, `/logic.js` and `/styles.css` serve frontend files. Other non-API requests return JSON 404 responses (`backend/app.js`).

Errors must use fixed public messages and appropriate status codes without exposing internal exceptions. The maintainer retained this Node preset rule because exception details are not part of the public API (`.github/factory/presets/node/CODING_STANDARDS.md`).

### Drift

The outer handler currently catches all exceptions, including JSON parsing and filesystem errors, and returns HTTP 400 with `err.message`. This conflicts with the confirmed error rule; it is documented here, not fixed (`backend/app.js`).

## Invariants

- Keep the app dependency-free: backend code uses Node built-ins and relative modules; the package declares neither runtime nor development dependencies (`backend/app.js`, `backend/server.js`, `package.json`).
- Each app instance owns its own todo array and ID counter, starting at 1. IDs increase on creation and are not reused after deletion (`backend/app.js`).
- Todos start incomplete, titles are trimmed and nonempty at creation, and only boolean values change completion (`backend/app.js`, `backend/app.test.js`).
- Storage is temporary and instance-local; a new app instance starts empty. The maintainer confirmed this demo design, so the map makes no persistence promise (`backend/app.js`, `package.json`).
- The summary counts incomplete todos and uses "1 item left" only for a count of one (`frontend/logic.js`, `frontend/logic.test.js`).
- Render todo titles as text, not HTML (`frontend/app.js`).

## Runtime and checks

The app requires Node 22 or later. `npm start` starts the server; `npm test` runs the colocated backend and frontend tests with Node's test runner. CI uses Node 22, runs the shared bootstrap script and runs factory tests separately (`package.json`, `scripts/bootstrap.sh`, `.github/workflows/ci.yml`).

The app currently logs its listening URL at startup. No deployment target is declared by this map (`backend/server.js`).
