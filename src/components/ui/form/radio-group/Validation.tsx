import { memo, type ReactNode } from "react";
import { getIn, type FieldProps } from "formik";
import type { ChoiceValue } from "../form.types";
import { RadioGroupDefault, type RadioGroupDefaultProps } from "./RadioGroup";

export type RadioGroupValidationProps = FieldProps &
  Omit<RadioGroupDefaultProps, "value" | "onChange" | "name"> & {
    helperText?: ReactNode;
    error?: boolean;
  };

export const RadioGroupValidation = memo(function RadioGroupValidation({
  field,
  form,
  meta,
  error,
  helperText,
  ...groupProps
}: RadioGroupValidationProps) {
  const touched = meta?.touched ?? getIn(form.touched, field.name);
  const message = meta?.error ?? getIn(form.errors, field.name);
  const feedback = {
    error: error ?? Boolean(touched && message),
    helperText: helperText ?? (touched ? (message as ReactNode) : undefined),
  };
  const value: ChoiceValue | "" =
    typeof field.value === "string" || typeof field.value === "number"
      ? field.value
      : "";

  return (
    <RadioGroupDefault
      {...groupProps}
      name={field.name}
      value={value}
      onChange={(nextValue) => {
        void form.setFieldValue(field.name, nextValue);
        void form.setFieldTouched(field.name, true);
      }}
      {...feedback}
    />
  );
});
