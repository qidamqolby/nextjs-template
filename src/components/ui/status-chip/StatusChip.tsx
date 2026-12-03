import type { ReactNode } from "react";
import Chip, { type ChipProps } from "@mui/material/Chip";

export type StatusChipProps = Omit<ChipProps, "label"> & {
  label: ReactNode;
};

export function StatusChip({
  label,
  size = "small",
  variant = "outlined",
  ...props
}: StatusChipProps) {
  return <Chip {...props} label={label} size={size} variant={variant} />;
}
