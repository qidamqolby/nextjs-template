import React from "react";
import { LineChart, lineClasses } from "@mui/x-charts/LineChart";
import {
  chartLegendLayout,
  getChartLegendStyles,
} from "@/components/ui/chart/legendLayout";

interface AreaChartProps {
  categories: string[];
  series: { name: string; data: number[] }[];
  height: number;
}

export function AreaChart({ categories, series, height }: AreaChartProps) {
  const maxValue = Math.max(0, ...series.flatMap((s) => s.data));
  const yMax = maxValue + maxValue * 0.25;

  return (
    <LineChart
      height={height}
      xAxis={[
        {
          scaleType: "point",
          data: categories,
        },
      ]}
      yAxis={[
        {
          max: yMax || undefined,
        },
      ]}
      series={series.map((s) => ({
        label: s.name,
        data: s.data,
        area: true,
        showMark: false,
        curve: "monotoneX",
      }))}
      slotProps={{
        legend: {
          ...chartLegendLayout,
          sx: getChartLegendStyles(height),
        },
      }}
      margin={{ top: 20, right: 40, bottom: 10, left: 0 }}
      sx={{
        [`& .${lineClasses.area}`]: {
          opacity: 0.25,
        },
        [`& .${lineClasses.line}`]: {
          strokeWidth: 3,
        },
      }}
    />
  );
}
