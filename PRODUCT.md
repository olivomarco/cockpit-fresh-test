# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Maintainers use this Todo demo to exercise the software factory with small,
observable changes. It is not a production task manager or the Factory cockpit.

## Product Purpose

Provide a small application against which maintainers can check factory-driven
changes. Success means a change can be evaluated through the add, complete,
delete and remaining-count workflow, with automated evidence where applicable.

## Operating Context

The demo runs as a browser page served by a Node.js process. Start it with
`npm start` and run the existing application tests with `npm test`.

The software factory manages development work; the Todo demo is the application
that work changes. Do not mix Todo items with factory tickets or pull requests.

## Capabilities and Constraints

- One shared Todo list per running server process, with no user accounts.
- Add an item with a nonblank title, mark it complete or incomplete, and delete it.
- Show the number of incomplete items, including zero.
- Keep items only in memory. Restarting the server clears the list.
- Keep accounts, durable storage, collaboration features and external
  integrations out of scope.

### Language

A **Todo item** is a named thing to do. It is either incomplete or complete.
A **remaining item** is an incomplete Todo item. Completion can be reversed;
deletion removes the item from the list with no undo.

Use "item" in interface copy and "Todo item" when distinguishing application
content from factory work. Do not call a Todo item a ticket.

### Required interactions

Enter or the Add button submits a nonblank title. Blank or whitespace-only
input creates no item. A checkbox changes completion in either direction.
Delete removes an item immediately, without a confirmation dialog.

The count reads "1 item left" for one remaining item and "N items left"
otherwise, including "0 items left" for an empty or fully completed list.

Loading and request failures must be visible. A failed operation must not
appear successful or discard an unsaved title.

## Product Principles

- Keep the demo small enough that a factory-driven change is easy to inspect.
- Prefer observable behavior and automated evidence over added functionality.
- Preserve the minimal workflow; do not grow a task-management platform.
- Distinguish implemented behavior from requirements the app has not met.

## Accessibility & Inclusion

The workflow must work with a keyboard and screen reader, with accessible
control names, visible focus, readable contrast and a layout that fits narrow
screens. Detailed interface guidance lives in [DESIGN.md](DESIGN.md).

## Evidence on Hand

[backend/app.js](backend/app.js) implements the temporary shared list.
[frontend/app.js](frontend/app.js) implements the browser actions, and
[frontend/logic.js](frontend/logic.js) defines the remaining count and wording.
Application tests live beside the backend and frontend code.

Accessible input and checkbox labels, loading feedback and request-error
feedback are current gaps. These documents establish requirements; they do
not implement those changes or claim that accessibility has been verified.
