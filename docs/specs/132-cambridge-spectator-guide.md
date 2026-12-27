# Cambridge Bumps spectator guide

**Status:** Approved by John Walley in the implementation request  
**Issue:** [rowing #132](https://github.com/johnwalley/rowing/issues/132)

## Visitor outcome

A first-time spectator can find out when racing is on, choose a viewing spot, and find the organiser's timetable or live coverage.

## Scope and behavior

- Add one evergreen Cambridge guide with sections for Lent, May, and Town Bumps. Give visitors the upcoming dates, a link to the official division timetable when available, and links to verified live coverage where offered.
- Include a simple mobile-friendly map and a text list of viewing spots with directions to reach them. Use current organiser or venue information for access details. Clearly label any spot that depends on access, opening hours, or event-specific rules. Make the same essential information available without using the map.
- Keep event dates, official timetable links, and coverage links together in a small checked-in file. Seasonal updates should require editing that file rather than the guide copy. If current information has not been published, label it as pending or omit the link. Do not present last season's timetable or coverage as current.
- Link to the guide from **Bumps explained** year-round. Surface a **Spectator guide** link on the Cambridge homepage from seven calendar days before the first race day through the final race day, using UK dates. Keep it distinct from the latest results links.
- Scope the guide and homepage link to Cambridge. Link to organiser information instead of reproducing race schedules.

## Acceptance criteria

- From the homepage in the race-week window, a visitor can open the guide, find their event's dates, reach the official timetable, and get directions to a viewing spot on a phone. Before and after the window, the guide remains reachable from **Bumps explained**.
- If a timetable or coverage link is missing, the guide avoids broken and stale links and leaves other event information available. A conditional-access spot displays its restriction in both the text and map presentation.
- Updating the seasonal data file changes the displayed dates and homepage window without editing the page. Oxford has no Cambridge spectator guide promotion.
