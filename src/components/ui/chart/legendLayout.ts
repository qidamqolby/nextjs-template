export const chartLegendLayout = {
  position: { vertical: "bottom", horizontal: "center" },
  direction: "horizontal",
} as const;

export const getChartLegendStyles = (height: number) =>
  ({
    width: "100%",
    maxWidth: "100%",
    maxHeight: Math.max(40, height * 0.25),
    justifyContent: "center",
    lineHeight: 1.5,
    overflowX: "hidden",
    overflowY: "auto",
    scrollbarWidth: "thin",
    "&::-webkit-scrollbar": {
      width: 8,
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "action.disabledBackground",
      borderRadius: 1,
    },
    "&::-webkit-scrollbar-thumb:hover": {
      backgroundColor: "action.hover",
    },
  }) as const;
