import * as React from "react";
import { PieChart as PieChartMUI } from "@mui/x-charts/PieChart";
import { legendClasses } from "@mui/x-charts/ChartsLegend";
import {
  chartLegendLayout,
  getChartLegendStyles,
} from "@/components/ui/chart/legendLayout";

interface PieChartProps {
  label: string[];
  series: number[];
  height: number;
}

export function PieChart({ label, series, height }: PieChartProps) {
  const data = label.map((name, i) => ({
    id: i,
    value: series[i] ?? 0,
    label: name,
  }));

  return (
    <PieChartMUI
      height={height}
      series={[{ data }]}
      slotProps={{
        legend: {
          ...chartLegendLayout,
          sx: {
            ...getChartLegendStyles(height),
            [`.${legendClasses.mark}`]: {
              width: 12,
              height: 12,
              borderRadius: 0.5,
              flexShrink: 0,
            },
          },
        },
      }}
      margin={{ top: 20, bottom: 20 }}
    />
  );
}
