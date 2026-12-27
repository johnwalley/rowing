type RaceDates = { start: string; end: string; tentative?: boolean };
type SpectatorEvent = {
  name: string;
  organiser: string;
  dates?: RaceDates;
  timetable?: string;
  coverage?: string;
};

// Use ISO calendar dates in UK time. Leave unpublished season details out.
export const spectatorEvents: SpectatorEvent[] = [
  {
    name: "Lent Bumps",
    organiser: "https://www.cucbc.org/lents",
    dates: { start: "2027-03-09", end: "2027-03-13", tentative: true },
  },
  {
    name: "May Bumps",
    organiser: "https://www.cucbc.org/mays",
    dates: { start: "2027-06-16", end: "2027-06-19", tentative: true },
  },
  {
    name: "Town Bumps",
    organiser: "https://www.crarowing.co.uk/town-bumps",
  },
];
