import type { ReactNode } from "react";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import type { SxProps, Theme } from "@mui/material/styles";

export type SearchFilterBarProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters?: ReactNode;
  onReset: () => void;
  searchLabel?: string;
  searchPlaceholder?: string;
  resetLabel?: string;
  disabled?: boolean;
  sx?: SxProps<Theme>;
};

export function SearchFilterBar({
  searchValue,
  onSearchChange,
  filters,
  onReset,
  searchLabel = "Search",
  searchPlaceholder,
  resetLabel = "Reset",
  disabled = false,
  sx,
}: SearchFilterBarProps) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={1.5}
      useFlexGap
      sx={[
        {
          alignItems: { xs: "stretch", md: "center" },
          width: "100%",
          flexWrap: { md: "wrap" },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <TextField
        size="small"
        fullWidth
        label={searchLabel}
        placeholder={searchPlaceholder}
        value={searchValue}
        disabled={disabled}
        onChange={(event) => onSearchChange(event.target.value)}
        sx={{ flex: { md: "1 1 18rem" }, minWidth: { md: 220 } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRounded fontSize="small" color="action" />
              </InputAdornment>
            ),
          },
        }}
      />
      {filters && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "wrap",
            minWidth: 0,
            flex: { md: "2 1 24rem" },
          }}
        >
          {filters}
        </Box>
      )}
      <Button
        type="button"
        variant="outlined"
        size="small"
        startIcon={<RestartAltRounded />}
        disabled={disabled}
        onClick={onReset}
        sx={{ alignSelf: { xs: "stretch", md: "center" }, flexShrink: 0 }}
      >
        {resetLabel}
      </Button>
    </Stack>
  );
}
