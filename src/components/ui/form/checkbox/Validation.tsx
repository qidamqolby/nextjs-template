import { memo, type ReactNode } from "react";
import type { FieldProps } from "formik";
import { CheckboxDefault, type CheckboxDefaultProps } from "./Default";
import { getFormikFieldFeedback } from "../formikFieldFeedback";

export type CheckboxValidationProps = FieldProps &
  Omit<
    CheckboxDefaultProps,
    "checked" | "onChange" | "onBlur" | "name" | "value"
  > & {
    helperText?: ReactNode;
    error?: boolean;
  };

export const CheckboxValidation = memo(function CheckboxValidation({
  field,
  form,
  meta,
  error,
  helperText,
  ...checkboxProps
}: CheckboxValidationProps) {
  const feedback = getFormikFieldFeedback({
    field,
    form,
    meta,
    error,
    helperText,
  });

  return (
    <CheckboxDefault
      {...checkboxProps}
      name={field.name}
      checked={Boolean(field.value)}
      onBlur={() => {
        void form.setFieldTouched(field.name, true);
      }}
      onChange={(_event, checked) => {
        void form.setFieldValue(field.name, checked);
        void form.setFieldTouched(field.name, true);
      }}
      {...feedback}
    />
  );
});
