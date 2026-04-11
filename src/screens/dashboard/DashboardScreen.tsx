import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Wifi, Bluetooth, Droplets, ChevronRight, Activity, AlertTriangle } from 'lucide-react';
import MoistureGauge from '../../components/gauges/MoistureGauge';
import WaterQualityMeter from '../../components/gauges/WaterQualityMeter';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import { useSensorStore } from '../../store/useSensorStore';
import { useNotificationStore } from '../../store/useNotificationStore';
import { useHistoryStore } from '../../store/useHistoryStore';
import { formatRelativeTime, formatPH } from '../../utils/formatters';
import { getPHStatus } from '../../utils/thresholds';
import { mockHistoryEvents } from '../../data/mockHistory';

const eventIcons: Record<string, typeof Droplets> = {
  watering: Droplets,
  alert: AlertTriangle,
  system: Wifi,
  sensor: Activity,
};

const eventColors: Record<string, string> = {
  watering: 'text-teal',
  alert: 'text-amber',
  system: 'text-text-tertiary',
  sensor: 'text-green-light',
};

const eventBorderColors: Record<string, string> = {
  watering: 'border-l-teal',
  alert: 'border-l-amber',
  system: 'border-l-text-tertiary',
  sensor: 'border-l-green-light',
};

export default function DashboardScreen() {
  const navigate = useNavigate();
  const {
    moisture,
    pH,
    waterQuality,
    waterLevel,
    isConnected,
    connectionType,
    potName,
    isWatering,
    waterNow,
  } = useSensorStore();
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const storeEvents = useHistoryStore((s) => s.events);

  // Seed mock history on first mount if store is empty
  useEffect(() => {
    const { events, addEvent } = useHistoryStore.getState();
    if (events.length === 0) {
      // Add mock events in reverse so newest end up first
      [...mockHistoryEvents].reverse().forEach((e) => {
        addEvent({
          type: e.type,
          title: e.title,
          description: e.description,
          metadata: e.metadata,
        });
      });
    }
  }, []);

  const recentEvents = useMemo(() => {
    return storeEvents.slice(0, 3);
  }, [storeEvents]);

  const phStatus = getPHStatus(pH);
  const isLowMoisture = moisture < 35;

  const connectionIcon = connectionType === 'bluetooth' ? Bluetooth : Wifi;
  const ConnectionIcon = connectionIcon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Custom TopBar */}
      <div className="h-[56px] flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold text-text-primary">{potName}</h1>
          <Badge variant={isConnected ? 'success' : 'danger'} size="sm">
            <span className="flex items-center gap-1">
              <ConnectionIcon size={10} />
              {isConnected ? 'Online' : 'Offline'}
            </span>
          </Badge>
        </div>
        <button
          onClick={() => navigate('/notifications')}
          className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-elevated transition-colors"
        >
          <Bell size={22} className="text-text-primary" />
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1 right-1 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </motion.span>
          )}
        </button>
      </div>

      {/* Hero Moisture Gauge */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center py-4 cursor-pointer"
        onClick={() => navigate('/moisture')}
      >
        <MoistureGauge value={moisture} size="lg" />
      </motion.div>

      {/* Stat Cards - horizontal scroll */}
      <div className="px-4 mb-4">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {/* Water Quality Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0 w-[140px]"
          >
            <Card onClick={() => navigate('/water-quality')} padding="sm" className="h-full">
              <p className="text-xs text-text-secondary mb-2 font-medium">Water Quality</p>
              <div className="flex justify-center">
                <WaterQualityMeter value={waterQuality} />
              </div>
            </Card>
          </motion.div>

          {/* pH Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex-shrink-0 w-[140px]"
          >
            <Card onClick={() => navigate('/water-quality')} padding="sm" className="h-full">
              <p className="text-xs text-text-secondary mb-2 font-medium">pH Level</p>
              <div className="flex flex-col items-center gap-1 py-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      phStatus === 'ideal'
                        ? 'bg-green-light'
                        : phStatus === 'warning'
                        ? 'bg-amber'
                        : 'bg-danger'
                    }`}
                  />
                  <span className="text-2xl font-bold text-text-primary">{formatPH(pH)}</span>
                </div>
                <Badge
                  variant={phStatus === 'ideal' ? 'success' : phStatus === 'warning' ? 'warning' : 'danger'}
                  size="sm"
                >
                  {phStatus === 'ideal' ? 'Ideal' : phStatus === 'warning' ? 'Warning' : 'Critical'}
                </Badge>
              </div>
            </Card>
          </motion.div>

          {/* Reservoir Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex-shrink-0 w-[140px]"
          >
            <Card padding="sm" className="h-full">
              <p className="text-xs text-text-secondary mb-2 font-medium">Reservoir</p>
              <div className="flex flex-col items-center gap-2 py-3">
                <Droplets
                  size={22}
                  className={waterLevel > 30 ? 'text-teal' : waterLevel > 15 ? 'text-amber' : 'text-danger'}
                />
                <span className="text-2xl font-bold text-text-primary">{Math.round(waterLevel)}%</span>
                <div className="w-full">
                  <ProgressBar
                    value={waterLevel}
                    color={waterLevel > 30 ? 'bg-teal' : waterLevel > 15 ? 'bg-amber' : 'bg-danger'}
                    height="sm"
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Water Now Button */}
      <div className="px-4 mb-5">
        <motion.button
          whileTap={isWatering ? undefined : { scale: 0.97 }}
          onClick={() => !isWatering && waterNow(100)}
          disabled={isWatering}
          animate={
            isLowMoisture && !isWatering
              ? {
                  boxShadow: [
                    '0 0 0 0px rgba(45, 106, 79, 0.3)',
                    '0 0 0 10px rgba(45, 106, 79, 0)',
                    '0 0 0 0px rgba(45, 106, 79, 0.3)',
                  ],
                }
              : {}
          }
          transition={
            isLowMoisture && !isWatering
              ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
          className={`w-full h-13 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-colors ${
            isWatering
              ? 'bg-green-primary/60 text-white cursor-not-allowed'
              : 'bg-green-primary text-white hover:bg-green-primary/90 cursor-pointer'
          }`}
        >
          {isWatering ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Droplets size={20} />
              </motion.div>
              Watering...
            </>
          ) : (
            <>
              <Droplets size={20} />
              Water Now
            </>
          )}
        </motion.button>
      </div>

      {/* Recent Activity */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-text-primary">Recent Activity</h2>
          <button
            onClick={() => navigate('/history')}
            className="text-sm font-medium text-green-primary flex items-center gap-0.5"
          >
            See All <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {recentEvents.length === 0 ? (
            <p className="text-sm text-text-tertiary text-center py-4">No activity yet</p>
          ) : (
            recentEvents.map((event) => {
              const Icon = eventIcons[event.type] || Activity;
              return (
                <Card key={event.id} padding="sm" className={`border-l-[3px] ${eventBorderColors[event.type]}`}>
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 ${eventColors[event.type]}`}>
                      <Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{event.title}</p>
                      <p className="text-xs text-text-secondary truncate">{event.description}</p>
                    </div>
                    <span className="text-[10px] text-text-tertiary flex-shrink-0">
                      {formatRelativeTime(event.timestamp)}
                    </span>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </motion.div>
  );
}
