import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Snackbar, { type SnackbarOrigin } from "@mui/material/Snackbar";
import { useTheme } from "@mui/material/styles";
import { useNotificationStore } from "@/stores/useNotification";

const MAX_VISIBLE_NOTIFICATIONS = 3;

const notificationPositions: SnackbarOrigin[] = [
  { vertical: "top", horizontal: "left" },
  { vertical: "top", horizontal: "center" },
  { vertical: "top", horizontal: "right" },
  { vertical: "bottom", horizontal: "left" },
  { vertical: "bottom", horizontal: "center" },
  { vertical: "bottom", horizontal: "right" },
];

export default function Notification() {
  const queue = useNotificationStore((state) => state.queue);
  const dismiss = useNotificationStore((state) => state.dismiss);
  const remove = useNotificationStore((state) => state.remove);
  const theme = useTheme();
  const visibleNotifications = queue.slice(0, MAX_VISIBLE_NOTIFICATIONS);

  if (visibleNotifications.length === 0) return null;

  return (
    <>
      {notificationPositions.map((position) => {
        const notificationsAtPosition = visibleNotifications.filter(
          (notification) =>
            notification.position.vertical === position.vertical &&
            notification.position.horizontal === position.horizontal,
        );

        if (notificationsAtPosition.length === 0) return null;

        return (
          <Stack
            key={`${position.vertical}-${position.horizontal}`}
            spacing={1}
            sx={{
              position: "fixed",
              zIndex: theme.zIndex.snackbar,
              width: "min(420px, calc(100vw - 32px))",
              pointerEvents: "none",
              top:
                position.vertical === "top"
                  ? { xs: theme.spacing(1), sm: theme.spacing(3) }
                  : "auto",
              bottom:
                position.vertical === "bottom"
                  ? { xs: theme.spacing(1), sm: theme.spacing(3) }
                  : "auto",
              left:
                position.horizontal === "left"
                  ? { xs: theme.spacing(1), sm: theme.spacing(3) }
                  : position.horizontal === "center"
                    ? "50%"
                    : "auto",
              right:
                position.horizontal === "right"
                  ? { xs: theme.spacing(1), sm: theme.spacing(3) }
                  : "auto",
              transform:
                position.horizontal === "center" ? "translateX(-50%)" : "none",
              alignItems:
                position.horizontal === "left"
                  ? "flex-start"
                  : position.horizontal === "right"
                    ? "flex-end"
                    : "center",
            }}
          >
            {notificationsAtPosition.map((notification) => (
              <Snackbar
                key={notification.id}
                open={notification.open}
                anchorOrigin={position}
                onClose={(_event, reason) => {
                  if (reason !== "clickaway") dismiss(notification.id);
                }}
                autoHideDuration={3000}
                slotProps={{
                  transition: {
                    onExited: () => remove(notification.id),
                  },
                }}
                sx={{
                  position: "static",
                  inset: "auto",
                  transform: "none",
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                  pointerEvents: "auto",
                }}
              >
                <Alert
                  onClose={() => dismiss(notification.id)}
                  severity={notification.type}
                  variant="filled"
                  sx={{ width: "100%" }}
                >
                  {notification.message}
                </Alert>
              </Snackbar>
            ))}
          </Stack>
        );
      })}
    </>
  );
}
