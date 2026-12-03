import type { ReactNode } from "react";
import CloseRounded from "@mui/icons-material/CloseRounded";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";

export type ActiveFilter = {
  id: string;
  label: ReactNode;
};

export type ActiveFilterChipsProps = {
  filters: readonly ActiveFilter[];
  onRemove: (id: string) => void;
  onClearAll?: () => void;
  clearAllLabel?: string;
  sx?: SxProps<Theme>;
};

export function ActiveFilterChips({
  filters,
  onRemove,
  onClearAll,
  clearAllLabel = "Clear all",
  sx,
}: ActiveFilterChipsProps) {
  if (filters.length === 0) return null;

  return (
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      role="group"
      aria-label="Active filters"
      sx={[
        {
          alignItems: "center",
          flexWrap: "wrap",
          width: "100%",
          gap: 1,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {filters.map((filter) => (
        <Chip
          key={filter.id}
          label={filter.label}
          onDelete={() => onRemove(filter.id)}
          deleteIcon={<CloseRounded aria-hidden="true" fontSize="small" />}
          aria-label={`Remove filter: ${typeof filter.label === "string" ? filter.label : filter.id}`}
          variant="outlined"
        />
      ))}
      {onClearAll && (
        <Button type="button" size="small" onClick={onClearAll}>
          {clearAllLabel}
        </Button>
      )}
    </Stack>
  );
}
