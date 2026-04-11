import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BellOff, Droplets, AlertTriangle, Wifi, Activity, Sparkles } from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import { useNotificationStore, type Notification } from '../../store/useNotificationStore';
import { mockNotifications } from '../../data/mockNotifications';
import { formatRelativeTime } from '../../utils/formatters';

const notificationIcons: Record<Notification['type'], typeof Droplets> = {
  water_refill: Droplets,
  low_moisture: Activity,
  bacteria: AlertTriangle,
  ph_alert: AlertTriangle,
  watering_complete: Droplets,
  connection: Wifi,
  weekly_summary: Sparkles,
};

const notificationColors: Record<Notification['type'], string> = {
  water_refill: 'bg-teal-light/30 text-teal',
  low_moisture: 'bg-amber-light/40 text-amber',
  bacteria: 'bg-danger-light/30 text-danger',
  ph_alert: 'bg-amber-light/40 text-amber',
  watering_complete: 'bg-green-bg text-green-primary',
  connection: 'bg-surface-elevated text-text-secondary',
  weekly_summary: 'bg-green-bg text-green-primary',
};

export default function NotificationsScreen() {
  const navigate = useNavigate();
  const notifications = useNotificationStore((s) => s.notifications);
  const markRead = useNotificationStore((s) => s.markRead);
  const markAllRead = useNotificationStore((s) => s.markAllRead);

  // Seed mock notifications if empty
  useEffect(() => {
    const state = useNotificationStore.getState();
    if (state.notifications.length === 0) {
      useNotificationStore.setState({
        notifications: [...mockNotifications],
        unreadCount: mockNotifications.filter((n) => !n.read).length,
      });
    }
  }, []);

  const hasUnread = useMemo(() => notifications.some((n) => !n.read), [notifications]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar
        title="Notifications"
        showBack
        onBack={() => navigate('/dashboard')}
        rightAction={
          hasUnread ? (
            <button
              onClick={markAllRead}
              className="text-xs font-semibold text-green-primary px-2 h-8 rounded-lg hover:bg-green-bg transition-colors"
            >
              Mark all read
            </button>
          ) : undefined
        }
      />

      <div className="px-4 pb-4">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-text-tertiary">
            <BellOff size={40} className="mb-3" />
            <p className="text-sm font-medium">No notifications</p>
            <p className="text-xs mt-1">You're all caught up!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {notifications.map((notif) => {
                const Icon = notificationIcons[notif.type];
                return (
                  <motion.div
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card
                      padding="sm"
                      onClick={() => !notif.read && markRead(notif.id)}
                      className={!notif.read ? 'bg-green-bg/40 border border-green-light/20' : ''}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            notificationColors[notif.type]
                          }`}
                        >
                          <Icon size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={`text-sm text-text-primary ${
                                !notif.read ? 'font-bold' : 'font-medium'
                              }`}
                            >
                              {notif.title}
                            </p>
                            {!notif.read && (
                              <span className="w-2 h-2 bg-green-primary rounded-full flex-shrink-0 mt-1.5" />
                            )}
                          </div>
                          <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                            {notif.message}
                          </p>
                          <p className="text-[10px] text-text-tertiary mt-1.5">
                            {formatRelativeTime(notif.timestamp)}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
