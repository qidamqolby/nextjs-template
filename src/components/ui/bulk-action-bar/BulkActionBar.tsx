import type { ReactNode } from "react";
import Close from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type BulkActionBarProps = {
  selectedCount: number;
  onClear: () => void;
  actions?: ReactNode;
  clearLabel?: string;
};

export function BulkActionBar({
  selectedCount,
  onClear,
  actions,
  clearLabel = "Clear selection",
}: BulkActionBarProps) {
  if (selectedCount <= 0) return null;

  return (
    <Box
      component="section"
      role="region"
      aria-label="Bulk actions"
      sx={{
        px: 2,
        py: 1.25,
        bgcolor: "action.hover",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", flexGrow: 1, minWidth: 0 }}
        >
          <Typography role="status" aria-live="polite" variant="body2">
            {selectedCount} {selectedCount === 1 ? "row" : "rows"} selected
          </Typography>
          <Button
            type="button"
            size="small"
            startIcon={<Close fontSize="small" />}
            onClick={onClear}
          >
            {clearLabel}
          </Button>
        </Stack>
        {actions && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {actions}
          </Box>
        )}
      </Stack>
    </Box>
  );
}
