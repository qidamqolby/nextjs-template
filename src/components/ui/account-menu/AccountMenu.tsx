import { useId, useState } from "react";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MenuActionItems } from "../menu-action/MenuActionItems";
import type { MenuActionItem } from "../menu-action/MenuActionItem";

export type AccountMenuProps = {
  displayName: string;
  secondaryLabel?: string;
  avatarUrl?: string;
  actions?: readonly MenuActionItem[];
};

export function AccountMenu({
  displayName,
  secondaryLabel,
  avatarUrl,
  actions = [],
}: AccountMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const id = useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const open = Boolean(anchorEl);
  const avatarFallback =
    displayName.trim().slice(0, 1).toLocaleUpperCase() || "?";

  return (
    <>
      <IconButton
        id={buttonId}
        type="button"
        aria-label={`Open account menu for ${displayName}`}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="menu"
        aria-expanded={open ? true : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{ gap: 0.25, borderRadius: 20, px: 0.75 }}
      >
        <Avatar
          alt=""
          src={avatarUrl}
          sx={{ width: 32, height: 32, fontSize: "0.875rem" }}
        >
          {avatarFallback}
        </Avatar>
        <ExpandMore fontSize="small" />
      </IconButton>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        aria-labelledby={buttonId}
      >
        <Box sx={{ px: 2, py: 1.5, minWidth: 220 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Avatar
              alt=""
              src={avatarUrl}
              sx={{ width: 40, height: 40, fontSize: "1rem" }}
            >
              {avatarFallback}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography noWrap variant="subtitle2">
                {displayName}
              </Typography>
              {secondaryLabel && (
                <Typography noWrap color="text.secondary" variant="body2">
                  {secondaryLabel}
                </Typography>
              )}
            </Box>
          </Stack>
        </Box>
        {actions.length > 0 && <Divider />}
        <MenuActionItems
          actions={actions}
          onAction={(action) => {
            setAnchorEl(null);
            action.onClick();
          }}
        />
      </Menu>
    </>
  );
}
