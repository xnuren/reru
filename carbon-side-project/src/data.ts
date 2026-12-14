import type { ChartTabularData } from "@carbon/charts";

const warmupDays = [
  "2026-11-29",
  "2026-11-30",
  "2026-12-01",
  "2026-12-02",
  "2026-12-03",
  "2026-12-04",
  "2026-12-05",
  "2026-12-06",
  "2026-12-07",
  "2026-12-08",
  "2026-12-09",
  "2026-12-10",
  "2026-12-11",
  "2026-12-12",
];

const warmupSends = [120, 145, 160, 190, 210, 240, 275, 300, 330, 365, 390, 420, 455, 480];
const engagedReplies = [18, 22, 25, 31, 34, 40, 47, 52, 58, 63, 70, 76, 82, 88];

export const warmupChartData: ChartTabularData = warmupDays.flatMap((date, index) => [
  { group: "Warmup sends", date, value: warmupSends[index] },
  { group: "Engaged replies", date, value: engagedReplies[index] },
]);

export const placementDonutData: ChartTabularData = [
  { group: "Primary inbox", value: 91 },
  { group: "Promotions", value: 6 },
  { group: "Spam", value: 3 },
];
