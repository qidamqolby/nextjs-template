import type { FieldProps } from "formik";

export type UploadOptions = {
  accept?: string;
  size?: "small" | "medium";
  disabled?: boolean;
  fullWidth?: boolean;
  label?: string;
  helperText?: string;
};

export type UploadDefaultProps = UploadOptions & {
  name: string;
  error?: string;
  touched?: boolean;
} & (
    | {
        multiple?: false;
        value?: File | null;
        onChange?: (file: File | null) => void;
      }
    | {
        multiple: true;
        value?: File[];
        onChange?: (files: File[]) => void;
      }
  );

export type UploadValidationProps = FieldProps &
  UploadOptions & {
    multiple?: boolean;
  };
