import React from "react";
import { FieldProps, getIn } from "formik";
import type { TextFieldProps } from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePickerComponentProps } from "../form.types";

const DateTimePickerValidationComponent: React.FC<
  Omit<DateTimePickerComponentProps, "value" | "onChange"> &
    FieldProps &
    Omit<TextFieldProps, "value" | "onChange">
> = (props) => {
  const {
    error,
    helperText,
    minDate,
    maxDate,
    field,
    form,
    disabled,
    label,
    size,
  } = props;

  const isTouched = getIn(form.touched, field.name);
  const errorMessage = getIn(form.errors, field.name);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        value={field.value}
        onChange={(e) => form.setFieldValue(field.name, e)}
        format={"DD/MM/YYYY HH:mm"}
        ampm={false}
        disabled={disabled}
        label={label}
        minDate={minDate ?? undefined}
        maxDate={maxDate ?? undefined}
        slotProps={{
          textField: {
            size,
            error: error ?? Boolean(isTouched && errorMessage),
            helperText: helperText ?? (isTouched && errorMessage),
            fullWidth: true,
          },
        }}
      />
    </LocalizationProvider>
  );
};

export const DateTimePickerValidation = React.memo(
  DateTimePickerValidationComponent,
);
