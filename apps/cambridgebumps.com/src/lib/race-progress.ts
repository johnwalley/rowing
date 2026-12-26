import type { DivisionResult, ProcessedEvent } from "bumps-results-tools/types";

/** A status applies only to the chart of the latest edition in its category. */
export function raceProgressLabel(
  event: ProcessedEvent,
  divisionResults: DivisionResult[][],
): string | null {
  const days = divisionResults.map((divisions, index) => {
    const schedule = event.off_divisions?.find(({ day }) => day === index + 1);
    const racing = divisions.filter(
      (result, division) =>
        result !== "off" &&
        (result !== "pending" || !schedule?.divisions.includes(division + 1)),
    );
    return {
      expected: schedule ? racing.length : undefined,
      posted: racing.filter((result) => result === "posted").length,
      started: racing.some((result) => result !== "pending"),
      complete: racing.every((result) => result === "posted"),
    };
  });

  if (days.every((day) => day.complete)) return null;

  const latest = days.findLastIndex((day) => day.started);
  if (latest === -1) return "Start order";

  const day = days[latest];
  if (day.complete) return `Through Day ${latest + 1}`;
  if (day.expected === undefined || day.posted === 0) {
    return `Day ${latest + 1} · partial`;
  }
  return `Day ${latest + 1} · ${day.posted}/${day.expected} divisions`;
}
