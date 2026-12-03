import { memo } from "react";
import UploadFormikField from "@/components/ui/form/upload/UploadFormikField";
import type { UploadValidationProps } from "@/components/ui/form/upload/upload.types";

const UploadValidation = memo(function UploadValidation(
  props: UploadValidationProps,
) {
  return <UploadFormikField {...props} />;
});

export default UploadValidation;
