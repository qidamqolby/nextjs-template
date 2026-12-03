import React from "react";
import type { TextFieldProps } from "@mui/material/TextField";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePickerComponentProps } from "../form.types";

const TimePickerDefaultComponent: React.FC<
  DateTimePickerComponentProps & Omit<TextFieldProps, "onChange" | "value">
> = (props) => {
  const { minTime, maxTime, disabled, label, size, value, onChange } = props;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TimePicker
        ampm={false}
        value={value}
        onChange={onChange}
        disabled={disabled}
        label={label}
        minTime={minTime ?? undefined}
        maxTime={maxTime ?? undefined}
        format="HH:mm:ss"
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

export const TimePickerDefault = React.memo(TimePickerDefaultComponent);
