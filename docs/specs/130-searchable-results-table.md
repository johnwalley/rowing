# Searchable results table on single-year bumps charts

**Status:** Approved by John Walley in the implementation request  
**Issue:** [rowing #130](https://github.com/johnwalley/rowing/issues/130)

## Visitor outcome

A visitor can find a crew's exact positions on a phone or with a screen reader without tracing its line across the chart.

## Scope and behavior

- Add a **Chart / Table** switch to single-year race charts on Cambridge and Oxford that have a crew list. Default to **Chart**. Both views show the same edition and category, and switching back preserves the chart's highlight settings.
- Display a native HTML table in starting order with one row per crew, the crew name, starting position, position after each race day, finishing position, and net places gained or lost. Use one consistent one-based overall ranking. Calculate positions from the same processed results as the chart.
- Provide a labeled crew search that matches full or partial displayed names regardless of case, including the boat number when entered. Show a clear empty state with a way to clear the search. Search filters table rows and is independent of chart highlights.
- Distinguish **Pending**, **Did not race**, and **Withdrawn** where the data supports those states. Keep positions already recorded before a withdrawal. Mark a missing result with unknown status as unavailable. Show finish and net movement only when the crew has a recorded finishing position for the edition. A start-order-only chart can show the starting positions.
- Support keyboard navigation and associated row and column headers. Keep controls within the viewport and let wide tables scroll horizontally within their own labeled region.

## Acceptance criteria

- A visitor can select **Table**, search for a crew such as `City 7`, read its row, clear the search, and switch back to the same chart with its highlight settings intact.
- A crew that starts 20th and finishes 17th shows 17th and +3. Daily positions and finish agree with the chart. A withdrawn crew keeps its prior positions and has no finish or net movement.
- During partial results, a recorded nil movement retains the crew's position. Pending and known non-racing divisions are labeled distinctly, and missing data never produces a fabricated rank.
- The view and search work by keyboard on both sites. A screen reader can identify a crew and the day for each cell. At 320 px, the table can scroll without making the whole page scroll sideways.

CSV export, sort controls, and multi-year tables are outside this issue.
