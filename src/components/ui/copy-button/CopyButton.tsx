import { useEffect, useRef, useState } from "react";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import DoneRounded from "@mui/icons-material/DoneRounded";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import type { SxProps, Theme } from "@mui/material/styles";

export type CopyButtonProps = {
  text: string;
  label?: string;
  copiedLabel?: string;
  errorLabel?: string;
  size?: "small" | "medium";
  disabled?: boolean;
  sx?: SxProps<Theme>;
};

type CopyStatus = "copied" | "error" | null;

export function CopyButton({
  text,
  label = "Copy to clipboard",
  copiedLabel = "Copied",
  errorLabel = "Copy failed",
  size = "small",
  disabled = false,
  sx,
}: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>(null);
  const [copying, setCopying] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const copyText = async () => {
    if (disabled || copying) return;
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setStatus(null);
    setCopying(true);

    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    } finally {
      setCopying(false);
      timeoutRef.current = window.setTimeout(() => setStatus(null), 1800);
    }
  };

  const title =
    status === "copied" ? copiedLabel : status === "error" ? errorLabel : label;

  return (
    <Tooltip
      title={title}
      arrow
      open={Boolean(status) || tooltipOpen}
      onOpen={() => setTooltipOpen(true)}
      onClose={() => setTooltipOpen(false)}
    >
      <span style={{ display: "inline-flex", position: "relative" }}>
        <IconButton
          type="button"
          aria-label={title}
          size={size}
          disabled={disabled || copying}
          onClick={copyText}
          sx={sx}
        >
          {status === "copied" ? (
            <DoneRounded fontSize={size} />
          ) : (
            <ContentCopyRounded fontSize={size} />
          )}
        </IconButton>
        <span
          role="status"
          aria-live="polite"
          style={{
            border: 0,
            clip: "rect(0, 0, 0, 0)",
            height: 1,
            margin: -1,
            overflow: "hidden",
            padding: 0,
            position: "absolute",
            whiteSpace: "nowrap",
            width: 1,
          }}
        >
          {status === "copied"
            ? copiedLabel
            : status === "error"
              ? errorLabel
              : ""}
        </span>
      </span>
    </Tooltip>
  );
}
