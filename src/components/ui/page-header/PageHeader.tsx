import type { ReactNode } from "react";
import NextLink from "next/link";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type PageBreadcrumb = {
  label: string;
  href?: string;
};

export type PageHeaderProps = {
  title: string;
  description?: ReactNode;
  breadcrumbs?: readonly PageBreadcrumb[];
  actions?: ReactNode;
};

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <Stack spacing={2} sx={{ mb: 4 }}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs aria-label="Breadcrumb">
          {breadcrumbs.map((breadcrumb, index) => {
            const isCurrentPage = index === breadcrumbs.length - 1;

            if (breadcrumb.href && !isCurrentPage) {
              return (
                <MuiLink
                  key={`${breadcrumb.href}:${breadcrumb.label}`}
                  component={NextLink}
                  href={breadcrumb.href}
                  color="inherit"
                  underline="hover"
                  variant="body2"
                >
                  {breadcrumb.label}
                </MuiLink>
              );
            }

            return (
              <Typography
                key={`${breadcrumb.href ?? "current"}:${breadcrumb.label}`}
                color={isCurrentPage ? "text.primary" : "text.secondary"}
                variant="body2"
                aria-current={isCurrentPage ? "page" : undefined}
              >
                {breadcrumb.label}
              </Typography>
            );
          })}
        </Breadcrumbs>
      )}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { sm: "flex-end" }, justifyContent: "space-between" }}
      >
        <Stack spacing={0.5} sx={{ minWidth: 0 }}>
          <Typography component="h1" variant="h4">
            {title}
          </Typography>
          {description && (
            <Typography color="text.secondary" variant="body1">
              {description}
            </Typography>
          )}
        </Stack>
        {actions && (
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignSelf: { xs: "flex-start", sm: "auto" }, flexShrink: 0 }}
          >
            {actions}
          </Stack>
        )}
      </Stack>
    </Stack>
  );
}
