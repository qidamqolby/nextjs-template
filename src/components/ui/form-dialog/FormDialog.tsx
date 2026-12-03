import { useId, type ReactNode } from "react";
import Dialog, { type DialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

export type FormDialogProps = Omit<
  DialogProps,
  "open" | "onClose" | "children" | "maxWidth" | "fullWidth"
> & {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
  actions?: ReactNode;
  maxWidth?: DialogProps["maxWidth"];
  fullWidth?: boolean;
};

export function FormDialog({
  open,
  title,
  onClose,
  children,
  actions,
  maxWidth = "sm",
  fullWidth = true,
  ...dialogProps
}: FormDialogProps) {
  const titleId = useId();

  return (
    <Dialog
      {...dialogProps}
      open={open}
      onClose={() => onClose()}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
      {actions !== undefined && actions !== null && (
        <DialogActions sx={{ px: 3, pb: 2 }}>{actions}</DialogActions>
      )}
    </Dialog>
  );
}
