import {
  memo,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import Close from "@mui/icons-material/Close";
import RestartAlt from "@mui/icons-material/RestartAlt";
import RotateLeft from "@mui/icons-material/RotateLeft";
import RotateRight from "@mui/icons-material/RotateRight";
import ZoomIn from "@mui/icons-material/ZoomIn";
import ZoomOut from "@mui/icons-material/ZoomOut";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { EmptyState } from "@/components/ui/states";

export type ViewerImage = { src: string; alt?: string; title?: string };
export type ImageViewerProps = {
  images: ViewerImage[];
  open: boolean;
  onClose: () => void;
  initialIndex?: number;
};

type ViewerNavigation = { previous: () => void; next: () => void };

function ViewerAction({
  label,
  onClick,
  disabled = false,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <Tooltip title={label}>
      <span>
        <IconButton aria-label={label} onClick={onClick} disabled={disabled}>
          {children}
        </IconButton>
      </span>
    </Tooltip>
  );
}

function ImageSlide({
  image,
  index,
  zoom,
  rotation,
  onReady,
}: {
  image: ViewerImage;
  index: number;
  zoom: number;
  rotation: number;
  onReady: (ready: boolean) => void;
}) {
  const [naturalSize, setNaturalSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      setViewport({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const sideways = rotation % 180 !== 0;
  const fit = naturalSize
    ? Math.min(
        viewport.width / (sideways ? naturalSize.height : naturalSize.width),
        viewport.height / (sideways ? naturalSize.width : naturalSize.height),
        1,
      )
    : 0;
  const imageWidth = (naturalSize?.width ?? 0) * fit * zoom;
  const imageHeight = (naturalSize?.height ?? 0) * fit * zoom;
  const canvasWidth = Math.max(
    viewport.width,
    sideways ? imageHeight : imageWidth,
  );
  const canvasHeight = Math.max(
    viewport.height,
    sideways ? imageWidth : imageHeight,
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.scrollLeft = (canvasWidth - viewport.width) / 2;
    stage.scrollTop = (canvasHeight - viewport.height) / 2;
  }, [canvasWidth, canvasHeight, viewport.width, viewport.height]);

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
  };
  const ready = Boolean(naturalSize) && !failed;

  return (
    <>
      <Box
        ref={stageRef}
        role="region"
        aria-label="Image preview"
        sx={{
          flex: 1,
          minHeight: 0,
          position: "relative",
          overflow: "auto",
          bgcolor: "action.hover",
          touchAction: zoom > 1 ? "none" : "auto",
          cursor: zoom > 1 ? "grab" : "default",
          "&:active": { cursor: zoom > 1 ? "grabbing" : "default" },
        }}
        onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
          if (zoom <= 1 || event.button !== 0 || !event.isPrimary) return;
          dragRef.current = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            left: event.currentTarget.scrollLeft,
            top: event.currentTarget.scrollTop,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
          const drag = dragRef.current;
          if (!drag || drag.pointerId !== event.pointerId) return;
          event.currentTarget.scrollLeft = drag.left - (event.clientX - drag.x);
          event.currentTarget.scrollTop = drag.top - (event.clientY - drag.y);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {!failed && (
          <Box
            sx={{
              position: "relative",
              width: canvasWidth ? canvasWidth + "px" : "100%",
              height: canvasHeight ? canvasHeight + "px" : "100%",
            }}
          >
            <Box
              key={attempt}
              component="img"
              src={image.src}
              alt={image.alt ?? image.title ?? "Image " + (index + 1)}
              draggable={false}
              onLoad={(event) => {
                setNaturalSize({
                  width: event.currentTarget.naturalWidth,
                  height: event.currentTarget.naturalHeight,
                });
                onReady(true);
              }}
              onError={() => {
                setFailed(true);
                onReady(false);
              }}
              sx={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: naturalSize ? imageWidth + "px" : undefined,
                height: naturalSize ? imageHeight + "px" : undefined,
                maxWidth: "none",
                transform: "translate(-50%, -50%) rotate(" + rotation + "deg)",
                visibility: naturalSize ? "visible" : "hidden",
                userSelect: "none",
              }}
            />
          </Box>
        )}
        {!ready && (
          <Stack
            sx={{
              position: "absolute",
              inset: 0,
              alignItems: "center",
              justifyContent: "center",
              p: 3,
            }}
          >
            {failed ? (
              <Alert
                severity="error"
                action={
                  <Button
                    color="inherit"
                    size="small"
                    onClick={() => {
                      onReady(false);
                      setFailed(false);
                      setNaturalSize(null);
                      setAttempt((value) => value + 1);
                    }}
                  >
                    Retry
                  </Button>
                }
              >
                This image could not be loaded.
              </Alert>
            ) : (
              <CircularProgress aria-label="Loading image" />
            )}
          </Stack>
        )}
      </Box>
    </>
  );
}

function ViewerContent({
  images,
  initialIndex,
  titleId,
  onClose,
  navigationRef,
}: Omit<ImageViewerProps, "open"> & {
  titleId: string;
  navigationRef: Ref<ViewerNavigation>;
}) {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex ?? 0);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [ready, setReady] = useState(false);
  const index = Math.max(0, Math.min(selectedIndex, images.length - 1));
  const image = images[index];
  const select = (target: number) => {
    if (target === index) return;
    setSelectedIndex(target);
    setZoom(1);
    setRotation(0);
    setReady(false);
  };
  const previous = () => select(Math.max(0, index - 1));
  const next = () => select(Math.min(images.length - 1, index + 1));
  const rotate = (degrees: number) => {
    setRotation((value) => (value + degrees + 360) % 360);
    setZoom(1);
  };
  const reset = () => {
    setZoom(1);
    setRotation(0);
  };
  const actions = [
    {
      label: "Zoom out",
      icon: <ZoomOut />,
      disabled: !ready || zoom === 1,
      onClick: () => setZoom((value) => Math.max(1, value - 0.5)),
    },
    {
      label: "Zoom in",
      icon: <ZoomIn />,
      disabled: !ready || zoom === 4,
      onClick: () => setZoom((value) => Math.min(4, value + 0.5)),
    },
    {
      label: "Rotate left",
      icon: <RotateLeft />,
      disabled: !ready,
      onClick: () => rotate(-90),
    },
    {
      label: "Rotate right",
      icon: <RotateRight />,
      disabled: !ready,
      onClick: () => rotate(90),
    },
    {
      label: "Reset image",
      icon: <RestartAlt />,
      disabled: !ready || (zoom === 1 && rotation === 0),
      onClick: reset,
    },
  ];

  useImperativeHandle(navigationRef, () => ({ previous, next }));
  return (
    <Stack sx={{ height: "100%", minHeight: 0 }}>
      <DialogTitle
        id={titleId}
        component="div"
        sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5 }}
      >
        <Typography component="h2" variant="h6" noWrap sx={{ flex: 1 }}>
          {image?.title ?? image?.alt ?? "Image viewer"}
        </Typography>
        <IconButton aria-label="Close image viewer" onClick={onClose} autoFocus>
          <Close />
        </IconButton>
      </DialogTitle>
      {image ? (
        <>
          <ImageSlide
            key={index + ":" + image.src}
            image={image}
            index={index}
            zoom={zoom}
            rotation={rotation}
            onReady={setReady}
          />
          <Stack
            direction="row"
            useFlexGap
            spacing={1}
            sx={{
              p: 1,
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: 1,
              borderColor: "divider",
            }}
          >
            <Stack direction="row" sx={{ alignItems: "center" }}>
              <ViewerAction
                label="Previous image"
                onClick={previous}
                disabled={index === 0}
              >
                <ChevronLeft />
              </ViewerAction>
              <Typography
                variant="body2"
                aria-live="polite"
                sx={{ minWidth: 48, textAlign: "center" }}
              >
                {index + 1} / {images.length}
              </Typography>
              <ViewerAction
                label="Next image"
                onClick={next}
                disabled={index === images.length - 1}
              >
                <ChevronRight />
              </ViewerAction>
            </Stack>
            <Stack direction="row" sx={{ alignItems: "center" }}>
              <Typography
                variant="body2"
                aria-live="polite"
                sx={{ minWidth: 48, textAlign: "center" }}
              >
                {Math.round(zoom * 100)}%
              </Typography>
              {actions.map((action) => (
                <ViewerAction
                  key={action.label}
                  label={action.label}
                  onClick={action.onClick}
                  disabled={action.disabled}
                >
                  {action.icon}
                </ViewerAction>
              ))}
            </Stack>
          </Stack>
        </>
      ) : (
        <Box sx={{ flex: 1, display: "grid", placeItems: "center" }}>
          <EmptyState title="No images to display" />
        </Box>
      )}
    </Stack>
  );
}

const ImageViewer = memo(function ImageViewer({
  images,
  open,
  onClose,
  initialIndex = 0,
}: ImageViewerProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const titleId = useId();
  const navigationRef = useRef<ViewerNavigation>(null);
  const startIndex = Number.isFinite(initialIndex)
    ? Math.trunc(initialIndex)
    : 0;
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!images.length || event.altKey || event.ctrlKey || event.metaKey)
      return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (event.key === "ArrowLeft") navigationRef.current?.previous();
      else navigationRef.current?.next();
    }
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="lg"
      aria-labelledby={titleId}
      onKeyDown={handleKeyDown}
      slotProps={{
        paper: { sx: { height: fullScreen ? "100dvh" : "min(85dvh, 800px)" } },
      }}
    >
      {open && (
        <ViewerContent
          key={startIndex}
          images={images}
          initialIndex={startIndex}
          titleId={titleId}
          onClose={onClose}
          navigationRef={navigationRef}
        />
      )}
    </Dialog>
  );
});

export default ImageViewer;
