import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";

export type LoadingStateProps = {
  label?: string;
  rows?: number;
  sx?: SxProps<Theme>;
};

export function LoadingState({
  label = "Loading content",
  rows = 3,
  sx,
}: LoadingStateProps) {
  const rowCount = Math.max(1, Math.floor(rows));

  return (
    <Box
      role="status"
      aria-label={label}
      aria-live="polite"
      aria-busy="true"
      sx={sx}
    >
      <Stack spacing={1}>
        {Array.from({ length: rowCount }, (_, index) => (
          <Skeleton
            key={index}
            aria-hidden="true"
            animation="wave"
            variant="text"
            width={index === rowCount - 1 ? "60%" : "100%"}
          />
        ))}
      </Stack>
    </Box>
  );
}
