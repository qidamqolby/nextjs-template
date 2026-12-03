import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import type { MenuActionItem } from "./MenuActionItem";

type MenuActionItemsProps = {
  actions: readonly MenuActionItem[];
  onAction: (action: MenuActionItem) => void;
};

export function MenuActionItems({ actions, onAction }: MenuActionItemsProps) {
  return actions.map((action) => (
    <MenuItem
      key={action.id}
      disabled={action.disabled}
      onClick={() => onAction(action)}
      sx={action.destructive ? { color: "error.main" } : undefined}
    >
      {action.icon && (
        <ListItemIcon
          sx={{
            minWidth: 36,
            color: action.destructive ? "inherit" : undefined,
          }}
        >
          {action.icon}
        </ListItemIcon>
      )}
      <ListItemText primary={action.label} />
    </MenuItem>
  ));
}
