import { getIn } from "formik";
import UploadField from "@/components/ui/form/upload/UploadField";
import type { UploadValidationProps } from "@/components/ui/form/upload/upload.types";

type UploadFormikFieldProps = UploadValidationProps & {
  variant?: "button" | "dropzone";
};

export default function UploadFormikField({
  field,
  form,
  multiple,
  variant,
  fullWidth = false,
  ...options
}: UploadFormikFieldProps) {
  const error = getIn(form.errors, field.name);
  const common = {
    ...options,
    name: field.name,
    variant,
    fullWidth,
    touched: Boolean(getIn(form.touched, field.name)),
    error: typeof error === "string" ? error : undefined,
    onBlur: () => {
      void form.setFieldTouched(field.name, true);
    },
  };
  const onChange = (value: File | null | File[]) => {
    void form.setFieldValue(field.name, value);
    void form.setFieldTouched(field.name, true, false);
  };

  return multiple ? (
    <UploadField
      {...common}
      multiple
      value={Array.isArray(field.value) ? field.value : []}
      onChange={onChange}
    />
  ) : (
    <UploadField {...common} value={field.value ?? null} onChange={onChange} />
  );
}
