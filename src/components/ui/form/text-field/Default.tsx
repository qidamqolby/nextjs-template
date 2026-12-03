import { memo } from "react";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import { mergeSlotProps } from "@mui/material/utils";

export const TextFieldDefault = memo(function TextFieldDefault({
  inputMode,
  slotProps,
  ...props
}: TextFieldProps) {
  return (
    <TextField
      {...props}
      slotProps={{
        ...slotProps,
        htmlInput: mergeSlotProps(slotProps?.htmlInput, { inputMode }),
      }}
    />
  );
});
