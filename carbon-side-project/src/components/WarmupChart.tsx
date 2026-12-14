import { LineChart } from "@carbon/charts-react";
import { ScaleTypes, type LineChartOptions } from "@carbon/charts";
import { warmupChartData } from "../data";

const options: LineChartOptions = {
  title: "Warmup volume — last 14 days",
  axes: {
    bottom: {
      title: "Date",
      mapsTo: "date",
      scaleType: ScaleTypes.TIME,
    },
    left: {
      title: "Messages per day",
      mapsTo: "value",
      scaleType: ScaleTypes.LINEAR,
    },
  },
  curve: "curveMonotoneX",
  height: "320px",
};

export function WarmupChart() {
  return <LineChart data={warmupChartData} options={options} />;
}
