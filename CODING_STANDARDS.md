# Coding standards

These rules cover the todo app. Module ownership and API behavior are documented in `ARCHITECTURE.md`; factory tooling follows its separate instructions (`.github/instructions/factory.instructions.md`).

## Tests

- Add or update a colocated `*.test.js` test for every behavior change (`.github/copilot-instructions.md`, `backend/app.test.js`, `frontend/logic.test.js`).
- Use Node's test runner and strict assertions; run the app tests with `npm test` (`package.json`, `backend/app.test.js`, `frontend/logic.test.js`).
- Exercise API behavior through an HTTP server on an ephemeral port, and close it after the tests (`backend/app.test.js`).
- Create the data a test needs rather than relying on another test to create it (`backend/app.test.js`, `frontend/logic.test.js`).
- Cover success and invalid-input or missing-resource cases when adding API behavior (`backend/app.test.js`, `.github/factory/presets/node/CODING_STANDARDS.md`).

## Backend API

- Keep todo routes under `/api/todos`; return JSON except for the empty 204 deletion response (`backend/app.js`).
- Validate creation titles as strings, trim them, and reject blank titles with HTTP 400 (`backend/app.js`, `backend/app.test.js`).
- Accept completion updates only when `done` is boolean (`backend/app.js`).
- Return fixed public errors with the appropriate status: 400 for invalid input, 404 for missing resources and 405 for unsupported methods; keep internal exception details off the wire (`backend/app.js`, `.github/factory/presets/node/CODING_STANDARDS.md`).

### Drift

The maintainer retained the fixed-error rule to avoid exposing implementation details. The outer catch currently returns `err.message` as HTTP 400 for every caught exception, including internal errors (`backend/app.js`).

## Frontend

- Build dynamic DOM elements with `createElement` and put todo titles in `textContent`, never `innerHTML` (`frontend/app.js`).
- Keep styling in the stylesheet rather than inline style attributes (`frontend/index.html`, `frontend/app.js`, `frontend/styles.css`).
- Keep summary calculations free of browser and network APIs so they remain directly testable (`frontend/logic.js`, `frontend/logic.test.js`).
- Give interactive controls visible text or an accessible label; the maintainer retained this preset requirement so controls can be identified without relying on placeholders or visual proximity (`.github/factory/presets/node/CODING_STANDARDS.md`).

### Drift

The title input has only a placeholder, and the dynamically created checkboxes have no associated labels. These gaps remain for a behavior-changing task; this documentation does not claim the controls meet the confirmed rule (`frontend/index.html`, `frontend/app.js`).

## Code style

- Use CommonJS for backend modules and Node-consumed shared logic; keep the browser logic usable as a plain script (`backend/app.js`, `backend/server.js`, `frontend/logic.js`, `frontend/index.html`).
- Use `const` unless a binding must be reassigned, strict equality and early returns for route and input guards (`backend/app.js`, `frontend/app.js`, `frontend/logic.js`).
- Use Node built-ins and relative imports rather than adding dependencies (`backend/app.js`, `backend/server.js`, `package.json`).
- Keep environment-variable reads at the server entry point (`backend/server.js`, `.github/factory/presets/node/backend/architecture.test.js`).
