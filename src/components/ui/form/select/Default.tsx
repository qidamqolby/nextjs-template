import { memo } from "react";
import MenuItem from "@mui/material/MenuItem";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { mergeSlotProps } from "@mui/material/utils";
import type { SelectComponentProps } from "../form.types";

export const SelectDefault = memo(function SelectDefault({
  options,
  placeholder,
  slotProps,
  ...props
}: TextFieldProps & SelectComponentProps) {
  return (
    <TextField
      {...props}
      select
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
