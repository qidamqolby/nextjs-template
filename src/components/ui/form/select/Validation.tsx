import { memo } from "react";
import { getIn, type FieldProps } from "formik";
import MenuItem from "@mui/material/MenuItem";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { mergeSlotProps } from "@mui/material/utils";
import type { SelectComponentProps } from "../form.types";

export const SelectValidation = memo(function SelectValidation({
  field,
  form,
  meta,
  error,
  helperText,
  options,
  placeholder,
  slotProps,
  ...props
}: FieldProps & TextFieldProps & SelectComponentProps) {
  const touched = meta?.touched ?? getIn(form.touched, field.name);
  const message = meta?.error ?? getIn(form.errors, field.name);

  return (
    <TextField
      {...field}
      {...props}
      select
      error={error ?? Boolean(touched && message)}
      helperText={helperText ?? (touched && message)}
      slotProps={{
        ...slotProps,
        select: mergeSlotProps(slotProps?.select, {
          displayEmpty: true,
          renderValue: (value: unknown) =>
            options.find((option) => option.id === value)?.name ?? placeholder,
          IconComponent: KeyboardArrowDown,
        }),
      }}
    >
      {options.map((option) => (
        <MenuItem key={option.id} value={option.id}>
          {option.name}
        </MenuItem>
      ))}
    </TextField>
  );
});
