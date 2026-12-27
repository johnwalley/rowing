# Find and share an individual crew

**Status:** Approved by John Walley in the implementation request  
**Issue:** [rowing #131](https://github.com/johnwalley/rowing/issues/131)

## Visitor outcome

A visitor following a particular boat can find its line on the chart and send a link that takes someone else straight to that crew.

## Scope and behavior

- Add a keyboard-accessible **Find a crew** control to single-year race charts with crew data on Cambridge and Oxford. Search the crews shown on the current chart by displayed name and boat number. Retain the existing club highlighter.
- On selection, identify the crew by name, distinguish its line from the other crews, and bring it into the viewport. When a club highlight is also active, give the selected crew the stronger visual treatment. Use a text label and a visible style that does not rely on color alone. Clearing the crew restores the previous club highlight.
- Offer **Copy crew link** for the selection. The URL identifies the exact edition, category, and crew and preserves other active chart options. Opening it restores the same selection and brings the crew into view. Keep focus usable for keyboard users.
- Treat the selection as specific to that race. Clear it when moving to a different chart. An unknown or stale crew identifier leaves the chart usable without a crew selected.
- Where a crew withdrew or has only a start position, identify its available line or starting label. The control must not imply the crew has completed results.

## Acceptance criteria

- On a chart with City 6 and City 7, a visitor can select City 7 by name on a phone or with the keyboard, see its label and available line, and distinguish it from a club-wide highlight.
- Opening the copied link in a fresh window selects the same crew on the same edition and category. This also works for a historical year with two races and for the site's chart highlight options.
- Clearing the crew preserves the remaining chart options. Switching edition or category does not carry a crew selection to the other race. A missing or invalid selection does not hide the chart.

Multi-year charts are outside this issue.
