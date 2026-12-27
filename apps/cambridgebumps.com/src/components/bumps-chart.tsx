import { BumpsChart as Chart, type Event } from "react-bumps-chart";
import { useEffect, useMemo, useRef } from "react";

import { measureChartText } from "@/lib/measure-text";

import classes from "./bumps-chart.module.css";
import "react-bumps-chart/dist/index.css";

type BumpsChartProps = {
  data: Event;
  club?: string | null;
  crewIndex?: number;
  blades?: boolean;
  spoons?: boolean;
};

export default function BumpsChart({
  data,
  club,
  crewIndex = -1,
  blades = false,
  spoons = false,
}: BumpsChartProps) {
  const chart = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (crewIndex < 0 || !chart.current) return;
    const { start, num_name } = data.crews[crewIndex];
    const label = Array.from(chart.current.querySelectorAll("svg text")).find(
      (text) => text.textContent === start || text.textContent === num_name,
    );
    (label ?? chart.current).scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [data, crewIndex]);

  // An individual selection takes priority while retaining the club option.
  const highlightedData = useMemo(() => {
    if (!club && crewIndex < 0) return data;

    return {
      ...data,
      crews: data.crews.map((crew, index) => ({
        ...crew,
        highlight: crewIndex >= 0 ? index === crewIndex : crew.club === club,
      })),
    };
  }, [data, club, crewIndex]);

  return (
    <div ref={chart} className={classes.chart}>
      <Chart
        data={highlightedData}
        blades={blades}
        spoons={spoons}
        measureText={measureChartText}
      />
    </div>
  );
}
