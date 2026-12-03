import { memo } from "react";
import UploadFormikField from "@/components/ui/form/upload/UploadFormikField";
import type { UploadValidationProps } from "@/components/ui/form/upload/upload.types";

const UploadDropzoneValidation = memo(function UploadDropzoneValidation(
  props: UploadValidationProps,
) {
  return <UploadFormikField {...props} variant="dropzone" />;
});

export default UploadDropzoneValidation;
