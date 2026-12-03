import { useId, type ReactNode } from "react";
import FormControl from "@mui/material/FormControl";
import FormControlLabel, {
  type FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Switch, { type SwitchProps } from "@mui/material/Switch";
import { mergeSlotProps } from "@mui/material/utils";

export type SwitchDefaultProps = Omit<SwitchProps, "checked" | "onChange"> & {
  label: ReactNode;
  checked: boolean;
  onChange: NonNullable<SwitchProps["onChange"]>;
  helperText?: ReactNode;
  error?: boolean;
  labelPlacement?: FormControlLabelProps["labelPlacement"];
};

export function SwitchDefault({
  label,
  checked,
  onChange,
  helperText,
  error = false,
  disabled,
  required,
  labelPlacement,
  slotProps,
  ...switchProps
}: SwitchDefaultProps) {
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
          <Switch
            {...switchProps}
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
