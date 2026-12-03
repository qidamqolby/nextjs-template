import { memo } from "react";
import { getIn, type FieldProps } from "formik";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import { mergeSlotProps } from "@mui/material/utils";

export const TextFieldValidation = memo(function TextFieldValidation({
  field,
  form,
  meta,
  error,
  helperText,
  inputMode,
  slotProps,
  ...props
}: FieldProps & TextFieldProps) {
  const touched = meta?.touched ?? getIn(form.touched, field.name);
  const message = meta?.error ?? getIn(form.errors, field.name);

  return (
    <TextField
      {...field}
      {...props}
      error={error ?? Boolean(touched && message)}
      helperText={helperText ?? (touched && message)}
      slotProps={{
        ...slotProps,
        htmlInput: mergeSlotProps(slotProps?.htmlInput, { inputMode }),
      }}
    />
  );
});
