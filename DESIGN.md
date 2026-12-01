# Design

## Overview

Preserve the Todo demo's existing compact, single-column interface. It serves
the workflow in [PRODUCT.md](PRODUCT.md), not a marketing page or a production
task-management suite.

The current visual source is [frontend/styles.css](frontend/styles.css), with
structure in [frontend/index.html](frontend/index.html) and item rendering in
[frontend/app.js](frontend/app.js). Values below describe that implementation.
Interaction and accessibility requirements are stated separately from current
gaps; this document does not claim a visual or accessibility audit.

## Colors

| Role | Current value |
|---|---|
| Body text | `#291d40` |
| Heading, primary hover and focus | `#4d2bb6` |
| Primary action, panel accent and checkbox accent | `#6540d6` |
| Page background | `linear-gradient(135deg, #eee5ff, #ddf8f3)` |
| Panel and button text | `#fff` |
| Input border | `#8170a6` |
| Delete action | `#bb245e` |
| Delete hover | `#9b184a` |
| Completed text | `#6b627a` |

Keep purple for primary actions and focus, and the distinct pink-red treatment
for Delete. Never use color alone to communicate completion or failure.
Maintain readable text and control contrast; the table is not proof of
compliance.

## Typography

Use the existing `system-ui, sans-serif` stack without external font assets.
Buttons inherit the surrounding font and use weight `600`. Keep a clear Todo
heading, plain item titles and a subordinate remaining-count summary. Avoid
adding a decorative type system to this small demo.

## Layout

Keep this order: Todo heading, add form, item list, remaining count. The current
panel uses a `480px` maximum content width, `3rem auto` margin and `1.5rem`
padding. The form places the title input and Add button in one row with a
`0.5rem` gap.

Each item row contains a completion checkbox, flexible title and Delete
button. Current rows use a `0.5rem` gap and `0.4rem` vertical padding.

The layout must fit narrow screens without horizontal scrolling or obscured
controls. Long titles must wrap without pushing Delete off screen. Preserve
the simple hierarchy rather than adding navigation, dashboards or extra
panels. Narrow-screen and long-title behavior still need browser verification.

## Elevation & Depth

Use the existing white panel with its `4px` purple top border and
`0 8px 24px #4424771a` shadow against the pale gradient. Do not add further
elevation layers or decorative effects.

## Shapes

Keep the panel's `8px` radius and controls' `6px` radius. Current controls use
`0.5rem` input padding and `0.5rem 0.8rem` button padding. Retain native
checkboxes and familiar button shapes.

## Components

### Add form

Keep the "What needs doing?" prompt and Add action. Enter and Add submit a
trimmed, nonblank title; blank input creates no item. The title field needs an
accessible name independent of its placeholder.

### Todo item

The checkbox represents completion and must have the item's title as its
accessible name. Complete items remain in the list, with a checked checkbox,
struck-through title and muted text. Unchecking restores the incomplete state.

Delete removes the item immediately, with no confirmation or undo. Its
accessible name must distinguish which item it removes. Keep focus usable
when an action refreshes or removes a row.

### Remaining count

Show "1 item left" for one incomplete item and "N items left" otherwise.
An empty or fully completed list shows "0 items left". Keep completed items
out of the remaining count.

### Loading, errors and focus

Show loading and request failures accessibly. Do not treat a failed request
as success or clear an unsaved title after failure. Keyboard users must be
able to reach and activate every action.

Preserve the existing `2px solid #4d2bb6` focus outline with `2px` offset.
Accessible control names, loading/error feedback and reliable focus after
list refreshes are requirements, not verified current behavior.

## Do's and Don'ts

- Preserve the existing visual direction and minimal workflow.
- Use direct English labels and the Todo terminology in PRODUCT.md.
- Do not add accounts, storage, integrations or collaboration UI.
- Do not claim that documented accessibility or feedback gaps are fixed.
