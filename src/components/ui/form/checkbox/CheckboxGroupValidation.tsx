import { memo, type ReactNode } from "react";
import { getIn, type FieldProps } from "formik";
import type { ChoiceValue } from "../form.types";
import {
  CheckboxGroupDefault,
  type CheckboxGroupDefaultProps,
} from "./CheckboxGroup";

export type CheckboxGroupValidationProps = FieldProps &
  Omit<CheckboxGroupDefaultProps, "value" | "onChange" | "name"> & {
    helperText?: ReactNode;
    error?: boolean;
  };

export const CheckboxGroupValidation = memo(function CheckboxGroupValidation({
  field,
  form,
  meta,
  error,
  helperText,
  ...groupProps
}: CheckboxGroupValidationProps) {
  const touched = meta?.touched ?? getIn(form.touched, field.name);
  const message = meta?.error ?? getIn(form.errors, field.name);
  const feedback = {
    error: error ?? Boolean(touched && message),
    helperText: helperText ?? (touched ? (message as ReactNode) : undefined),
  };
  const value: ChoiceValue[] = Array.isArray(field.value)
    ? field.value.filter(
        (item): item is ChoiceValue =>
          typeof item === "string" || typeof item === "number",
      )
    : [];

  return (
    <CheckboxGroupDefault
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
