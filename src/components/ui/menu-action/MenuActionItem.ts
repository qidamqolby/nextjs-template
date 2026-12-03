import type { ReactNode } from "react";

export type MenuActionItem = {
  id: string;
  label: string;
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
};
