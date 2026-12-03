import { useId, type ReactNode } from "react";
import Checkbox, { type CheckboxProps } from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel, {
  type FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import { mergeSlotProps } from "@mui/material/utils";

export type CheckboxDefaultProps = Omit<
  CheckboxProps,
  "checked" | "onChange"
> & {
  label: ReactNode;
  checked: boolean;
  onChange: NonNullable<CheckboxProps["onChange"]>;
  helperText?: ReactNode;
  error?: boolean;
  labelPlacement?: FormControlLabelProps["labelPlacement"];
};

export function CheckboxDefault({
  label,
  checked,
  onChange,
  helperText,
  error = false,
  disabled,
  required,
  labelPlacement,
  slotProps,
  ...checkboxProps
}: CheckboxDefaultProps) {
  const helperTextId = useId();
  const hasHelperText = helperText !== undefined && helperText !== null;

  return (
    <FormControl error={error} disabled={disabled} required={required}>
      <FormControlLabel
        label={label}
        disabled={disabled}
        required={required}
        labelPlacement={labelPlacement}
        control={
          <Checkbox
            {...checkboxProps}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            required={required}
            slotProps={{
              ...slotProps,
              input: mergeSlotProps(slotProps?.input, {
                "aria-describedby": hasHelperText ? helperTextId : undefined,
              }),
            }}
          />
        }
      />
      {hasHelperText && (
        <FormHelperText id={helperTextId}>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
}
