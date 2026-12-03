import type { ReactNode } from "react";
import InboxOutlined from "@mui/icons-material/InboxOutlined";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";

export type EmptyStateProps = {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  sx?: SxProps<Theme>;
};

export function EmptyState({
  title,
  description,
  icon = <InboxOutlined color="action" fontSize="large" />,
  action,
  sx,
}: EmptyStateProps) {
  return (
    <Paper
      variant="outlined"
      sx={[
        {
          p: { xs: 4, sm: 6 },
          borderRadius: 1,
          bgcolor: "background.paper",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
        {icon && (
          <Box
            aria-hidden="true"
            sx={{ display: "flex", color: "text.secondary" }}
          >
            {icon}
          </Box>
        )}
        <Stack spacing={0.5}>
          <Typography component="h2" variant="h6">
            {title}
          </Typography>
          {description && (
            <Typography color="text.secondary" variant="body2">
              {description}
            </Typography>
          )}
        </Stack>
        {action}
      </Stack>
    </Paper>
  );
}
