import { useState } from "react";
import type { Event } from "react-bumps-chart";

export function ResultsTable({
  event,
  latest,
}: {
  event: Event;
  latest: boolean;
}) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase("en-GB");
  const rows = event.crews.flatMap((crew, index) => {
    const name = crew.num_name.trim();
    if (
      !name.toLocaleLowerCase("en-GB").includes(query) &&
      !`${crew.club} ${crew.number}`.toLocaleLowerCase("en-GB").includes(query)
    )
      return [];

    let position: number | null = index;
    const unknown = latest && !event.full_set ? "Pending" : "Unavailable";
    const days = Array.from({ length: event.days }, (_, day) => {
      if (position === null) return crew.withdrawn ? "Withdrawn" : unknown;
      const move: number | null = event.move[day]?.[position] ?? null;
      if (move === null) {
        position = null;
        return crew.withdrawn ? "Withdrawn" : unknown;
      }
      let withinDivision = position;
      const division = event.div_size[day].findIndex((size) => {
        if (withinDivision < size) return true;
        withinDivision -= size;
        return false;
      });
      const racedAbove =
        withinDivision === 0 &&
        division > 0 &&
        event.completed[day][division - 1];
      const off =
        event.skip[day][position] ||
        (division >= 0 && !event.completed[day][division] && !racedAbove);
      position -= move;
      return off ? "Did not race" : position + 1;
    });
    const finish = !crew.withdrawn && position !== null ? position + 1 : null;
    return {
      name,
      start: index + 1,
      days,
      finish,
      gain: finish === null ? null : index + 1 - finish,
    };
  });

  return (
    <div className="mb-4 w-full min-w-0 space-y-3">
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex min-w-0 flex-col gap-1 text-sm">
          Search crews
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-md border border-input bg-background px-3 py-2"
          />
        </label>
        {search && (
          <button
            type="button"
            className="rounded-md border px-3 py-2 text-sm"
            onClick={() => setSearch("")}
          >
            Clear search
          </button>
        )}
      </div>
      {rows.length === 0 ? (
        <p role="status">No crews match your search.</p>
      ) : (
        <div
          role="region"
          aria-label="Crew results"
          tabIndex={0}
          className="max-w-full overflow-x-auto rounded-md border"
        >
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Crew results in starting order
            </caption>
            <thead className="bg-muted">
              <tr>
                <th scope="col" className="p-2">
                  Crew
                </th>
                <th scope="col" className="p-2">
                  Start
                </th>
                {Array.from({ length: event.days }, (_, day) => (
                  <th key={day} scope="col" className="p-2 whitespace-nowrap">
                    Day {day + 1}
                  </th>
                ))}
                <th scope="col" className="p-2">
                  Finish
                </th>
                <th scope="col" className="p-2 whitespace-nowrap">
                  Net places
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.start} className="border-t">
                  <th scope="row" className="p-2 font-medium">
                    {row.name}
                  </th>
                  <td className="p-2">{row.start}</td>
                  {row.days.map((result, day) => (
                    <td key={day} className="p-2">
                      {result}
                    </td>
                  ))}
                  <td className="p-2">{row.finish ?? "—"}</td>
                  <td className="p-2">
                    {row.gain === null
                      ? "—"
                      : row.gain > 0
                        ? `+${row.gain}`
                        : row.gain}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
