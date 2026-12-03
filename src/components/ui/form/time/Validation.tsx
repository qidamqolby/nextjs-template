import React from "react";
import { FieldProps, getIn } from "formik";
import type { TextFieldProps } from "@mui/material/TextField";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePickerComponentProps } from "../form.types";

const TimePickerValidationComponent: React.FC<
  Omit<DateTimePickerComponentProps, "value" | "onChange"> &
    FieldProps &
    Omit<TextFieldProps, "value" | "onChange">
> = (props) => {
  const {
    error,
    helperText,
    field,
    form,
    disabled,
    label,
    minTime,
    maxTime,
    size,
  } = props;

  const isTouched = getIn(form.touched, field.name);
  const errorMessage = getIn(form.errors, field.name);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TimePicker
        ampm={false}
        value={field.value}
        onChange={(e) => form.setFieldValue(field.name, e)}
        disabled={disabled}
        label={label}
        minTime={minTime ?? undefined}
        maxTime={maxTime ?? undefined}
        format="HH:mm:ss"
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

export const TimePickerValidation = React.memo(TimePickerValidationComponent);
