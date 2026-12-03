import { memo } from "react";
import UploadField from "@/components/ui/form/upload/UploadField";
import type { UploadDefaultProps } from "@/components/ui/form/upload/upload.types";

const UploadDropzoneDefault = memo(function UploadDropzoneDefault(
  props: UploadDefaultProps,
) {
  return <UploadField {...props} variant="dropzone" />;
});

export default UploadDropzoneDefault;
