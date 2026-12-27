# Direct homepage links to the latest results

**Status:** Approved by John Walley in the implementation request  
**Issue:** [rowing #129](https://github.com/johnwalley/rowing/issues/129)

## Visitor outcome

From either bumps homepage, visitors can open the latest event's chart for their category in one tap and tell whether it contains a start order or race results.

## Scope and behavior

- Replace the latest-event announcement's single destination with a compact group containing the event name, year, and a link per available category. Use the existing latest-event selection and category labels on Cambridge and Oxford.
- Use the chart data to determine availability. Label a category with a published crew list and no race outcomes as **Start order** alongside its category name. Once it has any race outcomes, link it as results. Omit categories with no chart data, including pre-generated empty chart pages. Keep both links within the same edition even if one category's previous edition has results.
- Keep both links visible and keyboard accessible on desktop and phone. Keep the general chart and Bumps explained entry points.

## Acceptance criteria

- If the latest Cambridge edition has both categories, Open and Women each link directly to its own chart. If one is a start order, that link identifies both the category and **Start order**.
- If the latest edition has data for only one category, show only that category. A visitor never lands on an empty page or an older edition from the latest-event links.
- Oxford uses the same layout with its configured labels. The links have distinct accessible names and fit at a 320 px viewport without horizontal scrolling.
- Publishing a new edition or its first result updates the homepage through the normal data build with no homepage copy edits.
