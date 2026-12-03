import { useId, useState } from "react";
import MoreVert from "@mui/icons-material/MoreVert";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import { MenuActionItems } from "../menu-action/MenuActionItems";
import type { MenuActionItem } from "../menu-action/MenuActionItem";

export type RowActionMenuProps = {
  actions: readonly MenuActionItem[];
  label?: string;
};

export function RowActionMenu({
  actions,
  label = "Row actions",
}: RowActionMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const id = useId();
  const menuId = `${id}-menu`;
  const open = Boolean(anchorEl);

  if (actions.length === 0) return null;

  return (
    <>
      <IconButton
        type="button"
        aria-label={label}
        aria-controls={open ? menuId : undefined}
        aria-haspopup="menu"
        aria-expanded={open ? true : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        size="small"
      >
        <MoreVert fontSize="small" />
      </IconButton>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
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
