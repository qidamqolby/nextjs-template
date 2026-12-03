import { useId, type ReactNode } from "react";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import MuiRadioGroup, {
  type RadioGroupProps as MuiRadioGroupProps,
} from "@mui/material/RadioGroup";
import type { RadioProps } from "@mui/material/Radio";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ChoiceValue, SelectOption } from "../form.types";

export type RadioGroupDefaultProps = Omit<
  MuiRadioGroupProps,
  "children" | "value" | "onChange" | "sx"
> & {
  label: ReactNode;
  options: readonly SelectOption[];
  value: ChoiceValue | "";
  onChange: (value: ChoiceValue) => void;
  helperText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  size?: RadioProps["size"];
  color?: RadioProps["color"];
  sx?: SxProps<Theme>;
};

export function RadioGroupDefault({
  label,
  options,
  value,
  onChange,
  helperText,
  error = false,
  disabled = false,
  required = false,
  fullWidth = false,
  size = "medium",
  color,
  sx,
  ...radioGroupProps
}: RadioGroupDefaultProps) {
  const labelId = useId();
  const helperTextId = useId();
  const hasHelperText = helperText !== undefined && helperText !== null;
  const selectedIndex = options.findIndex((option) =>
    Object.is(option.id, value),
  );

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
      <MuiRadioGroup
        {...radioGroupProps}
        value={selectedIndex < 0 ? "" : String(selectedIndex)}
        aria-labelledby={labelId}
        aria-describedby={hasHelperText ? helperTextId : undefined}
        onChange={(_event, selectedValue) => {
          const option = options[Number(selectedValue)];
          if (option) onChange(option.id);
        }}
      >
        {options.map((option, index) => (
          <FormControlLabel
            key={typeof option.id + ":" + String(option.id)}
            value={String(index)}
            label={option.name}
            required={required}
            disabled={disabled}
            control={<Radio size={size} color={color} />}
          />
        ))}
      </MuiRadioGroup>
      {hasHelperText && (
        <FormHelperText id={helperTextId}>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
}
