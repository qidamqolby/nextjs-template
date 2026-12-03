import { getIn, type FieldProps } from "formik";
import type { ReactNode } from "react";

type FormikFieldFeedbackProps = Pick<FieldProps, "field" | "form" | "meta"> & {
  error?: boolean;
  helperText?: ReactNode;
};

export function getFormikFieldFeedback({
  field,
  form,
  meta,
  error,
  helperText,
}: FormikFieldFeedbackProps) {
  const touched = meta?.touched ?? getIn(form.touched, field.name);
  const message = meta?.error ?? getIn(form.errors, field.name);

  return {
    error: error ?? Boolean(touched && message),
    helperText: helperText ?? (touched ? (message as ReactNode) : undefined),
  };
}
