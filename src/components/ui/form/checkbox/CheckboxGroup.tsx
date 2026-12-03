import { useId, type ReactNode } from "react";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import type { SxProps, Theme } from "@mui/material/styles";
import type { CheckboxProps } from "@mui/material/Checkbox";
import type { ChoiceValue, SelectOption } from "../form.types";

export type CheckboxGroupDefaultProps = {
  label: ReactNode;
  options: readonly SelectOption[];
  value: readonly ChoiceValue[];
  onChange: (value: ChoiceValue[]) => void;
  name?: string;
  helperText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  row?: boolean;
  fullWidth?: boolean;
  size?: CheckboxProps["size"];
  sx?: SxProps<Theme>;
};

export function CheckboxGroupDefault({
  label,
  options,
  value,
  onChange,
  name,
  helperText,
  error = false,
  disabled = false,
  required = false,
  row = false,
  fullWidth = false,
  size = "medium",
  sx,
}: CheckboxGroupDefaultProps) {
  const labelId = useId();
  const helperTextId = useId();
  const hasHelperText = helperText !== undefined && helperText !== null;

  return (
    <FormControl
      component="fieldset"
      error={error}
      disabled={disabled}
      required={required}
      fullWidth={fullWidth}
      sx={sx}
    >
      <FormLabel component="legend" id={labelId}>
        {label}
      </FormLabel>
      <FormGroup
        row={row}
        aria-labelledby={labelId}
        aria-describedby={hasHelperText ? helperTextId : undefined}
      >
        {options.map((option) => {
          const selected = value.some((selectedValue) =>
            Object.is(selectedValue, option.id),
          );

          return (
            <FormControlLabel
              key={typeof option.id + ":" + String(option.id)}
              label={option.name}
              value={String(option.id)}
              disabled={disabled}
              control={
                <Checkbox
                  name={name}
                  value={String(option.id)}
                  checked={selected}
                  disabled={disabled}
                  required={required}
                  size={size}
                  onChange={(_event, checked) => {
                    if (checked) {
                      if (!selected) onChange([...value, option.id]);
                    } else {
                      onChange(
                        value.filter(
                          (selectedValue) =>
                            !Object.is(selectedValue, option.id),
                        ),
                      );
                    }
                  }}
                />
              }
            />
          );
        })}
      </FormGroup>
      {hasHelperText && (
        <FormHelperText id={helperTextId}>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
}
