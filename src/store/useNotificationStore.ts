import { create } from 'zustand';

export interface Notification {
  id: string;
  type:
    | 'water_refill'
    | 'low_moisture'
    | 'bacteria'
    | 'ph_alert'
    | 'watering_complete'
    | 'connection'
    | 'weekly_summary';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearAll: () => void;
}

let notificationIdCounter = 0;

function generateId(): string {
  notificationIdCounter += 1;
  return `notif-${Date.now()}-${notificationIdCounter}`;
}

function computeUnreadCount(notifications: Notification[]): number {
  return notifications.filter((n) => !n.read).length;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,

  addNotification: (notification) =>
    set((state) => {
      const newNotification: Notification = {
        ...notification,
        id: generateId(),
        timestamp: new Date(),
        read: false,
      };
      const notifications = [newNotification, ...state.notifications];
      return {
        notifications,
        unreadCount: computeUnreadCount(notifications),
      };
    }),

  markRead: (id) =>
    set((state) => {
      const notifications = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return {
        notifications,
        unreadCount: computeUnreadCount(notifications),
      };
    }),

  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  clearAll: () =>
    set({
      notifications: [],
      unreadCount: 0,
    }),
}));

export default useNotificationStore;
