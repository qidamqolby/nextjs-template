import { memo, type ReactNode } from "react";
import type { FieldProps } from "formik";
import { getFormikFieldFeedback } from "../formikFieldFeedback";
import { SwitchDefault, type SwitchDefaultProps } from "./Default";

export type SwitchValidationProps = FieldProps &
  Omit<
    SwitchDefaultProps,
    "checked" | "onChange" | "onBlur" | "name" | "value"
  > & {
    helperText?: ReactNode;
    error?: boolean;
  };

export const SwitchValidation = memo(function SwitchValidation({
  field,
  form,
  meta,
  error,
  helperText,
  ...switchProps
}: SwitchValidationProps) {
  const feedback = getFormikFieldFeedback({
    field,
    form,
    meta,
    error,
    helperText,
  });

  return (
    <SwitchDefault
      {...switchProps}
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
