import React from "react";
import type { TextFieldProps } from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePickerComponentProps } from "../form.types";

type DateTimePickerDefaultProps = DateTimePickerComponentProps &
  Omit<TextFieldProps, "onChange" | "value">;

const DateTimePickerDefaultComponent: React.FC<DateTimePickerDefaultProps> = (
  props,
) => {
  const { minDate, maxDate, disabled, label, size, value, onChange } = props;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        value={value}
        onChange={onChange}
        format={"DD/MM/YYYY HH:mm"}
        ampm={false}
        disabled={disabled}
        label={label}
        minDate={minDate ?? undefined}
        maxDate={maxDate ?? undefined}
        slotProps={{
          textField: {
            size,
            fullWidth: true,
          },
        }}
      />
    </LocalizationProvider>
  );
};

export const DateTimePickerDefault = React.memo(DateTimePickerDefaultComponent);
