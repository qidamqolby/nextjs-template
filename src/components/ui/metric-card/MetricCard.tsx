import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";

export type MetricCardProps = {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  trend?: ReactNode;
  sx?: SxProps<Theme>;
};

export function MetricCard({ label, value, icon, trend, sx }: MetricCardProps) {
  return (
    <Card
      variant="outlined"
      sx={[
        { height: "100%", bgcolor: "background.paper" },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
        <Stack spacing={1.5}>
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
          >
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography
                component="h3"
                variant="subtitle2"
                color="text.secondary"
              >
                {label}
              </Typography>
              <Typography
                component="div"
                variant="h4"
                sx={{ overflowWrap: "anywhere" }}
              >
                {value}
              </Typography>
            </Stack>
            {icon && (
              <Box
                aria-hidden="true"
                sx={{ display: "flex", color: "text.secondary" }}
              >
                {icon}
              </Box>
            )}
          </Stack>
          {trend && <Box>{trend}</Box>}
        </Stack>
      </CardContent>
    </Card>
  );
}
