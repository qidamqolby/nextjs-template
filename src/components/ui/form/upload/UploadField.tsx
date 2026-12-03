import { useId, useRef, useState } from "react";
import type { DragEvent } from "react";
import CloseRounded from "@mui/icons-material/CloseRounded";
import CloudUploadOutlined from "@mui/icons-material/CloudUploadOutlined";
import Button from "@mui/material/Button";
import FormHelperText from "@mui/material/FormHelperText";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { getUploadBorderStyles } from "@/components/ui/form/upload/borderStyles";
import {
  acceptsFile,
  fileKey,
  mergeFiles,
} from "@/components/ui/form/upload/fileSelection";
import type { UploadDefaultProps } from "@/components/ui/form/upload/upload.types";

type UploadFieldProps = UploadDefaultProps & {
  variant?: "button" | "dropzone";
  onBlur?: () => void;
};

export default function UploadField(props: UploadFieldProps) {
  const {
    name,
    accept = "",
    size = "medium",
    fullWidth = true,
    label,
    helperText,
    error,
    touched,
    variant = "button",
    onBlur,
  } = props;
  const theme = useTheme();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [localFiles, setLocalFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [selectionError, setSelectionError] = useState("");
  const controlled = props.value !== undefined;
  const disabled = Boolean(props.disabled || (controlled && !props.onChange));
  const selectedFiles = controlled
    ? Array.isArray(props.value)
      ? props.value
      : props.value
        ? [props.value]
        : []
    : localFiles;
  const multiple = Boolean(props.multiple);
  const fileName = selectedFiles.length
    ? multiple
      ? `${selectedFiles.length} file${selectedFiles.length === 1 ? "" : "s"} selected`
      : selectedFiles[0].name
    : multiple
      ? "No files chosen"
      : "No file chosen";
  const message = selectionError || (touched ? error : undefined);
  const borderStyles = getUploadBorderStyles(theme, {
    disabled,
    error: Boolean(message),
  });
  const chooseLabel = multiple ? "Choose files" : "Choose file";
  const describedBy = message || helperText ? `${id}-helper` : undefined;

  const updateFiles = (files: File[]) => {
    if (!controlled) setLocalFiles(files);
    if (props.multiple) props.onChange?.(files);
    else props.onChange?.(files[0] ?? null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const selectFiles = (files: File[]) => {
    if (disabled || !files.length) return;
    const accepted = files.filter((file) => acceptsFile(file, accept));
    const rejected = files.filter((file) => !acceptsFile(file, accept));
    setSelectionError(
      rejected.length
        ? `File type not accepted: ${rejected.map((file) => file.name).join(", ")}. Allowed types: ${accept}.`
        : "",
    );
    if (accepted.length) {
      updateFiles(
        multiple ? mergeFiles(selectedFiles, accepted) : [accepted[0]],
      );
    } else {
      onBlur?.();
    }
  };

  const removeFiles = (files: File[]) => {
    if (disabled) return;
    setSelectionError("");
    updateFiles(files);
  };

  const isFileDrag = (event: DragEvent<HTMLDivElement>) =>
    event.dataTransfer.types.includes("Files");

  return (
    <Stack
      spacing={0.5}
      sx={{
        width: fullWidth ? "100%" : "fit-content",
        maxWidth: "100%",
        minWidth: 0,
      }}
    >
      {label && (
        <Typography
          id={`${id}-label`}
          variant="body2"
          color={disabled ? "text.disabled" : "text.primary"}
        >
          {label}
        </Typography>
      )}
      <input
        id={id}
        ref={inputRef}
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        disabled={disabled}
        onChange={(event) => {
          selectFiles(Array.from(event.currentTarget.files ?? []));
          event.currentTarget.value = "";
        }}
      />
      <Stack
        direction="row"
        sx={{ position: "relative", width: "100%", minWidth: 0 }}
        onDragEnter={
          variant === "dropzone"
            ? (event) => {
                if (!isFileDrag(event)) return;
                event.preventDefault();
                dragDepth.current += 1;
                if (!disabled) setDragActive(true);
              }
            : undefined
        }
        onDragOver={
          variant === "dropzone"
            ? (event) => {
                if (!isFileDrag(event)) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = disabled ? "none" : "copy";
              }
            : undefined
        }
        onDragLeave={
          variant === "dropzone"
            ? (event) => {
                event.preventDefault();
                dragDepth.current = Math.max(0, dragDepth.current - 1);
                if (!dragDepth.current) setDragActive(false);
              }
            : undefined
        }
        onDrop={
          variant === "dropzone"
            ? (event) => {
                event.preventDefault();
                dragDepth.current = 0;
                setDragActive(false);
                selectFiles(Array.from(event.dataTransfer.files));
              }
            : undefined
        }
      >
        <Button
          type="button"
          disabled={disabled}
          aria-label={label ? `${chooseLabel} for ${label}` : chooseLabel}
          aria-describedby={describedBy}
          aria-invalid={Boolean(message)}
          onClick={() => inputRef.current?.click()}
          onBlur={onBlur}
          sx={{
            height:
              variant === "button" ? (size === "small" ? 40 : 56) : undefined,
            minHeight:
              variant === "dropzone"
                ? size === "small"
                  ? 144
                  : 184
                : undefined,
            flex: 1,
            minWidth: 0,
            width: "100%",
            border: 1,
            ...borderStyles,
            borderStyle: variant === "dropzone" ? "dashed" : "solid",
            borderRadius: 1,
            px: variant === "dropzone" ? 2 : 1,
            pr: variant === "button" && selectedFiles.length ? 5 : undefined,
            py: variant === "dropzone" ? 3 : 0.5,
            bgcolor: disabled
              ? "action.disabledBackground"
              : dragActive
                ? "action.hover"
                : undefined,
            ...(dragActive &&
              !disabled && {
                borderColor: message ? "error.main" : "primary.main",
              }),
            color: disabled ? "text.disabled" : "text.primary",
            justifyContent: variant === "dropzone" ? "center" : "flex-start",
            textAlign: variant === "dropzone" ? "center" : "left",
            textTransform: "none",
          }}
        >
          <Stack
            direction={variant === "dropzone" ? "column" : "row"}
            spacing={variant === "dropzone" ? 1 : 2}
            sx={{ alignItems: "center", width: "100%", minWidth: 0 }}
          >
            {variant === "dropzone" && (
              <>
                <CloudUploadOutlined color={disabled ? "disabled" : "action"} />
                <Typography variant="body1">
                  {dragActive && !disabled
                    ? "Drop files here"
                    : multiple
                      ? "Drag and drop files here"
                      : "Drag and drop a file here"}
                </Typography>
                <Typography
                  variant="body2"
                  color={disabled ? "text.disabled" : "text.secondary"}
                >
                  or click to browse
                </Typography>
              </>
            )}
            <Typography
              component="span"
              variant="button"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: 1,
                ...borderStyles,
                minWidth: 64,
                flexShrink: 0,
                py: size === "small" ? "3px" : "5px",
                px: size === "small" ? "9px" : "15px",
                borderRadius: 1,
                fontSize:
                  size === "small" ? theme.typography.pxToRem(13) : undefined,
                color: "inherit",
                textTransform: "none",
              }}
            >
              {chooseLabel}
            </Typography>
            {variant === "button" && (
              <Typography
                component="span"
                variant="body1"
                title={fileName}
                aria-live="polite"
                sx={{
                  color: disabled
                    ? "text.disabled"
                    : selectedFiles.length
                      ? "text.primary"
                      : "text.secondary",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                  textAlign: "left",
                }}
              >
                {fileName}
              </Typography>
            )}
          </Stack>
        </Button>
        {variant === "button" && selectedFiles.length > 0 && (
          <IconButton
            type="button"
            aria-label={
              multiple
                ? "Remove all selected files"
                : `Remove selected file ${selectedFiles[0].name}`
            }
            disabled={disabled}
            onClick={() => removeFiles([])}
            size="small"
            sx={{
              position: "absolute",
              right: 0.5,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 1,
            }}
          >
            <CloseRounded fontSize="small" />
          </IconButton>
        )}
      </Stack>
      {(multiple || variant === "dropzone") && selectedFiles.length > 0 && (
        <>
          <Stack
            component="ul"
            spacing={0.5}
            aria-label="Selected files"
            aria-live="polite"
            sx={{ listStyle: "none", m: 0, p: 0 }}
          >
            {selectedFiles.map((file, index) => (
              <Stack
                component="li"
                direction="row"
                key={`${fileKey(file)}-${index}`}
                sx={{ alignItems: "center", minWidth: 0, gap: 1, px: 1 }}
              >
                <Typography
                  variant="body2"
                  title={file.name}
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    color: disabled ? "text.disabled" : "text.primary",
                  }}
                >
                  {file.name}
                </Typography>
                <IconButton
                  type="button"
                  size="small"
                  disabled={disabled}
                  aria-label={`Remove selected file ${file.name}`}
                  onClick={() =>
                    removeFiles(
                      selectedFiles.filter(
                        (_, fileIndex) => fileIndex !== index,
                      ),
                    )
                  }
                >
                  <CloseRounded fontSize="small" />
                </IconButton>
              </Stack>
            ))}
          </Stack>
          {variant === "dropzone" && multiple && (
            <Button
              type="button"
              size="small"
              disabled={disabled}
              onClick={() => removeFiles([])}
              sx={{ alignSelf: "flex-start", textTransform: "none" }}
            >
              Clear all files
            </Button>
          )}
        </>
      )}
      {(message || helperText) && (
        <FormHelperText
          id={`${id}-helper`}
          error={Boolean(message)}
          role={message ? "alert" : undefined}
          sx={{ m: 0 }}
        >
          {message || helperText}
        </FormHelperText>
      )}
    </Stack>
  );
}
