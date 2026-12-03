import React from "react";
import type { TextFieldProps } from "@mui/material/TextField";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePickerComponentProps } from "../form.types";

type DatePickerDefaultProps = DateTimePickerComponentProps &
  Omit<TextFieldProps, "onChange" | "value">;

const DatePickerDefaultComponent: React.FC<DatePickerDefaultProps> = (
  props,
) => {
  const { minDate, maxDate, disabled, label, size, value, onChange } = props;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        value={value}
        onChange={onChange}
        format={"DD/MM/YYYY"}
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

export const DatePickerDefault = React.memo(DatePickerDefaultComponent);
