import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";

export type FormActionsProps = {
  onCancel: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  disabled?: boolean;
  sx?: SxProps<Theme>;
};

export function FormActions({
  onCancel,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  loading = false,
  disabled = false,
  sx,
}: FormActionsProps) {
  const actionsDisabled = disabled || loading;

  return (
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      sx={[
        { justifyContent: "flex-end", flexWrap: "wrap" },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Button
        type="button"
        variant="outlined"
        disabled={actionsDisabled}
        onClick={onCancel}
      >
        {cancelLabel}
      </Button>
      <Button
        type="submit"
        variant="contained"
        loading={loading}
        disabled={actionsDisabled}
      >
        {submitLabel}
      </Button>
    </Stack>
  );
}
