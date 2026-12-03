import { memo } from "react";
import UploadField from "@/components/ui/form/upload/UploadField";
import type { UploadDefaultProps } from "@/components/ui/form/upload/upload.types";

const UploadDefault = memo(function UploadDefault(props: UploadDefaultProps) {
  return <UploadField {...props} />;
});

export default UploadDefault;
