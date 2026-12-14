import { DonutChart } from "@carbon/charts-react";
import { Alignments, type DonutChartOptions } from "@carbon/charts";
import { placementDonutData } from "../data";

const options: DonutChartOptions = {
  title: "Where mail lands",
  resizable: true,
  legend: {
    position: "right",
    truncation: {
      type: "none",
    },
  },
  donut: {
    center: {
      label: "Primary inbox",
      number: 91,
      numberFormatter: (value: number) => `${value}%`,
    },
    alignment: Alignments.CENTER,
  },
  height: "320px",
};

export function PlacementDonut() {
  return <DonutChart data={placementDonutData} options={options} />;
}
