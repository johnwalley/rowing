# Results freshness and race progress

**Status:** Approved by John Walley in the implementation request  
**Issue:** [rowing #128](https://github.com/johnwalley/rowing/issues/128)

## Visitor outcome

A visitor checking the latest bumps chart can tell at a glance whether they are looking at the start order or results, how much racing has been recorded, and when the results last changed.

## Scope and behavior

- Show progress above the single-year chart on both Cambridge Bumps and Oxford Bumps. Apply it to the latest edition with chart data for each event and category, only while its results are incomplete. Older editions and complete charts have no progress line. A pre-generated page with no crew list does not count as an edition with chart data.
- If the crew list is available and no outcomes have been recorded, show **Start order**. There is no results timestamp at this stage. A page without a crew list keeps its existing empty state.
- Once results arrive, keep the status short. Use wording like **Through Day 1** when the most recent day with results is fully recorded, and **Day 2 · 2/5 divisions** when two of five divisions are fully recorded. If entries have arrived for a division but its results are incomplete, don't count it as fully recorded. A label such as **Day 2 · partial** is enough when no division is fully recorded yet.
- Count only divisions expected to produce results on that day. Divisions recorded as off or cancelled do not count toward the total or keep the edition open. A blank result alone does not establish that a division was off. When the schedule or cancellation information is unavailable, omit the division total and only declare the day complete if the available records establish that it is complete.
- Derive the last-updated time from the published history of the source results for that chart. New results and corrections count. Unrelated commits and rebuilds leave the time unchanged. Display an absolute date and time in UK local time. Omit the time if reliable source history is unavailable.
- Link to the official results where a reliable link is available. Keep the existing Town Bumps official-results notice and avoid duplicating its link.

This covers the results already published on the site. Live feeds, a race calendar, and backfilling archive metadata are outside scope.

## Acceptance criteria

- A latest chart with a crew list and no outcomes says **Start order**. A page without a crew list still shows the existing empty state.
- If five divisions are entered but only three are due to race on Day 2, two fully recorded divisions show **Day 2 · 2/3 divisions**. Starting the third division does not increase the count. Once its results are fully recorded, show **Through Day 2** if another racing day remains, or remove the progress line if the edition is complete.
- The chart displays its latest results update, advances the time when another result or a correction is published, and keeps the same time after an unrelated rebuild. The status still works if the timestamp is unavailable.
- If a division is known to be off or cancelled, its missing results do not keep the day or edition incomplete. If the data cannot distinguish an off division from pending results, the chart makes no unsupported claim about the total or completion.
- Once the chart's results are complete, the progress line goes away. It also stays off a historical chart with gaps and appears independently for the latest incomplete chart in each category on both sites.
- Where an official results link is available, visitors can reach it from the chart page. The Town Bumps link appears once.
