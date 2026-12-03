import { create } from "zustand";
import type { AlertColor } from "@mui/material/Alert";
import type { SnackbarOrigin } from "@mui/material/Snackbar";

export type NotificationPosition = SnackbarOrigin;

export interface Notification {
  id?: string;
  type: AlertColor;
  message: string;
  position?: NotificationPosition;
}

type QueuedNotification = Omit<Notification, "id" | "position"> & {
  id: string;
  position: NotificationPosition;
  open: boolean;
};

interface NotificationStore {
  queue: QueuedNotification[];
  notify: (notification: Notification) => void;
  dismiss: (id: string) => void;
  remove: (id: string) => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  queue: [],
  notify: (notification) => {
    const id = Math.random().toString(36).slice(2, 11);
    const notifWithId = {
      ...notification,
      id,
      position: notification.position ?? {
        vertical: "top",
        horizontal: "right",
      },
    };
    set((state) => {
      return { queue: [...state.queue, { ...notifWithId, open: true }] };
    });
  },
  dismiss: (id) =>
    set((state) => ({
      queue: state.queue.map((notification) =>
        notification.id === id
          ? { ...notification, open: false }
          : notification,
      ),
    })),
  remove: (id) =>
    set((state) => ({
      queue: state.queue.filter((notification) => notification.id !== id),
    })),
}));
