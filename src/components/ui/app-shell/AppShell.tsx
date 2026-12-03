import { useId, useMemo, useState, type ReactNode } from "react";
import NextLink from "next/link";
import { useRouter } from "next/router";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { APP_NAME } from "@/config/app";

const DRAWER_WIDTH = 280;

export type AppShellNavigationItem = {
  label: string;
  href?: string;
  icon?: ReactNode;
  disabled?: boolean;
  secondaryLabel?: string;
};

export type AppShellNavigationGroup = {
  id: string;
  label: string;
  items: readonly AppShellNavigationItem[];
};

export type AppShellProps = {
  children: ReactNode;
  navigationItems?: readonly AppShellNavigationItem[];
  navigationGroups?: readonly AppShellNavigationGroup[];
  brand?: ReactNode;
  actions?: ReactNode;
};

const EMPTY_NAVIGATION_ITEMS: readonly AppShellNavigationItem[] = [];
const EMPTY_NAVIGATION_GROUPS: readonly AppShellNavigationGroup[] = [];

function normalizePath(path: string) {
  const pathname = path.split(/[?#]/, 1)[0];
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function AppShell({
  children,
  navigationItems = EMPTY_NAVIGATION_ITEMS,
  navigationGroups = EMPTY_NAVIGATION_GROUPS,
  brand = APP_NAME,
  actions,
}: AppShellProps) {
  const router = useRouter();
  const theme = useTheme();
  const idPrefix = useId();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    {},
  );
  const currentPath = normalizePath(router.asPath);
  const allNavigationItems = useMemo(
    () => [
      ...navigationItems,
      ...navigationGroups.flatMap((group) => group.items),
    ],
    [navigationGroups, navigationItems],
  );

  const activeHref = useMemo(
    () =>
      allNavigationItems.reduce<string | undefined>((active, item) => {
        if (!item.href || item.disabled) return active;
        const itemPath = normalizePath(item.href);
        const matches =
          currentPath === itemPath ||
          (itemPath !== "/" && currentPath.startsWith(`${itemPath}/`));

        return matches && (!active || itemPath.length > active.length)
          ? itemPath
          : active;
      }, undefined),
    [allNavigationItems, currentPath],
  );

  const renderNavigationItem = (item: AppShellNavigationItem) => {
    const selected = Boolean(
      item.href && !item.disabled && normalizePath(item.href) === activeHref,
    );
    const content = (
      <>
        {item.icon && (
          <ListItemIcon
            aria-hidden="true"
            sx={{ minWidth: 40, color: "inherit" }}
          >
            {item.icon}
          </ListItemIcon>
        )}
        <ListItemText primary={item.label} secondary={item.secondaryLabel} />
      </>
    );

    return (
      <ListItem key={`${item.href ?? "disabled"}:${item.label}`} disablePadding>
        {item.href && !item.disabled ? (
          <ListItemButton
            component={NextLink}
            href={item.href}
            selected={selected}
            aria-current={selected ? "page" : undefined}
            onClick={() => setMobileDrawerOpen(false)}
            sx={{ mx: 1, borderRadius: 1 }}
          >
            {content}
          </ListItemButton>
        ) : (
          <ListItemButton disabled sx={{ mx: 1, borderRadius: 1 }}>
            {content}
          </ListItemButton>
        )}
      </ListItem>
    );
  };

  const getGroupContentId = (groupId: string) =>
    `${idPrefix}-navigation-${groupId.replace(/[^a-zA-Z0-9_-]/g, "-")}`;

  return (
    <Box sx={{ display: "flex", minHeight: "100dvh" }}>
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          ml: { md: `${DRAWER_WIDTH}px` },
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          {!isDesktop && (
            <IconButton
              color="inherit"
              edge="start"
              aria-label={
                mobileDrawerOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileDrawerOpen}
              aria-controls="app-navigation-drawer"
              onClick={() => setMobileDrawerOpen((open) => !open)}
              sx={{ mr: -1 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          {typeof brand === "string" ? (
            <Typography component="div" variant="h6" noWrap>
              {brand}
            </Typography>
          ) : (
            brand
          )}
          <Box sx={{ flexGrow: 1 }} />
          {actions}
        </Toolbar>
      </AppBar>

      <Box component="nav" aria-label="Main navigation" sx={{ flexShrink: 0 }}>
        <Drawer
          id="app-navigation-drawer"
          variant={isDesktop ? "permanent" : "temporary"}
          open={isDesktop || mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: DRAWER_WIDTH,
              borderRightColor: "divider",
            },
          }}
        >
          <Toolbar />
          <Divider />
          <List component="ul" disablePadding sx={{ py: 1 }}>
            {navigationItems.map((item) => {
              return renderNavigationItem(item);
            })}
            {navigationGroups.map((group) => {
              const expanded = expandedGroups[group.id] ?? true;
              const contentId = getGroupContentId(group.id);

              return (
                <Box component="li" key={group.id} sx={{ listStyle: "none" }}>
                  <ListItemButton
                    component="button"
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={contentId}
                    onClick={() =>
                      setExpandedGroups((current) => ({
                        ...current,
                        [group.id]: !expanded,
                      }))
                    }
                    sx={{ mx: 1, width: "calc(100% - 16px)", borderRadius: 1 }}
                  >
                    <Typography
                      component="span"
                      variant="subtitle2"
                      color="text.secondary"
                      sx={{ flexGrow: 1, textAlign: "left" }}
                    >
                      {group.label}
                    </Typography>
                    {expanded ? (
                      <ExpandLess fontSize="small" />
                    ) : (
                      <ExpandMore fontSize="small" />
                    )}
                  </ListItemButton>
                  <Collapse in={expanded} timeout="auto">
                    <List
                      id={contentId}
                      component="ul"
                      disablePadding
                      sx={{ pb: 1 }}
                    >
                      {group.items.map(renderNavigationItem)}
                    </List>
                  </Collapse>
                </Box>
              );
            })}
          </List>
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
