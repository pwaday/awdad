import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Wifi, Bluetooth, Clock, Zap } from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Toggle from '../../components/ui/Toggle';
import Slider from '../../components/ui/Slider';
import { useSensorStore } from '../../store/useSensorStore';
import { useToastStore } from '../../store/useToastStore';
import { formatRelativeTime } from '../../utils/formatters';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function WateringControlScreen() {
  const { isConnected, connectionType, isWatering, waterNow, lastWatered, moisture } = useSensorStore();
  const showToast = useToastStore((s) => s.show);

  const handleWater = () => {
    if (isWatering) return;
    waterNow(amount);
    showToast(`Dispensing ${amount}ml \u2014 watering started`, 'success');
  };
  const [amount, setAmount] = useState(100);
  const [scheduleEnabled, setScheduleEnabled] = useState(true);
  const [smartWatering, setSmartWatering] = useState(true);
  const [threshold, setThreshold] = useState(35);
  const [activeDays, setActiveDays] = useState<boolean[]>([true, true, true, true, true, false, false]);
  const [showDroplet, setShowDroplet] = useState(false);

  useEffect(() => {
    if (isWatering) {
      setShowDroplet(true);
    } else {
      const t = setTimeout(() => setShowDroplet(false), 500);
      return () => clearTimeout(t);
    }
  }, [isWatering]);

  const ConnectionIcon = connectionType === 'bluetooth' ? Bluetooth : Wifi;

  const toggleDay = (i: number) => {
    setActiveDays((prev) => prev.map((d, idx) => (idx === i ? !d : d)));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Watering Control" />

      <div className="px-4 pt-2 pb-4 flex flex-col gap-4">
        {/* Connection Status */}
        <Card padding="sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  isConnected ? 'bg-green-bg text-green-primary' : 'bg-danger-light text-danger'
                }`}
              >
                <ConnectionIcon size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">
                  {isConnected ? `Connected via ${connectionType === 'bluetooth' ? 'Bluetooth' : 'WiFi'}` : 'Disconnected'}
                </p>
                <p className="text-xs text-text-tertiary">
                  {lastWatered ? `Last watered ${formatRelativeTime(lastWatered)}` : 'No recent watering'}
                </p>
              </div>
            </div>
            <Badge variant={isConnected ? 'success' : 'danger'} size="sm">
              {isConnected ? 'Online' : 'Offline'}
            </Badge>
          </div>
        </Card>

        {/* Manual Watering */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Droplets size={16} className="text-teal" />
            <h3 className="text-sm font-semibold text-text-primary">Manual Watering</h3>
          </div>

          <Slider
            value={amount}
            onChange={setAmount}
            min={50}
            max={200}
            step={25}
            label="Amount"
            unit="ml"
          />

          <div className="mt-5 relative">
            <motion.button
              whileTap={isWatering ? undefined : { scale: 0.97 }}
              onClick={handleWater}
              disabled={isWatering || !isConnected}
              className={`w-full h-13 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-colors ${
                isWatering || !isConnected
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
                  Watering {amount}ml...
                </>
              ) : (
                <>
                  <Droplets size={20} />
                  Water Now ({amount}ml)
                </>
              )}
            </motion.button>

            <AnimatePresence>
              {showDroplet && (
                <motion.div
                  initial={{ y: -20, opacity: 0, scale: 0.8 }}
                  animate={{ y: 60, opacity: 1, scale: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeIn' }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                >
                  <Droplets size={24} className="text-teal" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="text-xs text-text-tertiary text-center mt-3">
            Current moisture: <span className="font-semibold text-text-secondary">{Math.round(moisture)}%</span>
          </p>
        </Card>

        {/* Schedule */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-green-primary" />
              <h3 className="text-sm font-semibold text-text-primary">Scheduled Watering</h3>
            </div>
            <Toggle checked={scheduleEnabled} onChange={setScheduleEnabled} />
          </div>

          <AnimatePresence>
            {scheduleEnabled && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-3 border-t border-surface-elevated">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs text-text-secondary">Watering time</p>
                    <p className="text-base font-semibold text-text-primary">7:00 AM</p>
                  </div>

                  <p className="text-xs text-text-secondary mb-2">Active days</p>
                  <div className="flex gap-1.5">
                    {DAYS.map((day, i) => (
                      <button
                        key={i}
                        onClick={() => toggleDay(i)}
                        className={`flex-1 h-9 rounded-lg text-xs font-semibold transition-colors ${
                          activeDays[i]
                            ? 'bg-green-primary text-white'
                            : 'bg-surface-elevated text-text-tertiary'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        {/* Smart Watering */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-amber" />
              <h3 className="text-sm font-semibold text-text-primary">Smart Watering</h3>
            </div>
            <Toggle checked={smartWatering} onChange={setSmartWatering} />
          </div>

          <p className="text-xs text-text-secondary mb-3">
            Automatically water when moisture drops below the threshold.
          </p>

          <AnimatePresence>
            {smartWatering && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-3 border-t border-surface-elevated">
                  <Slider
                    value={threshold}
                    onChange={setThreshold}
                    min={20}
                    max={80}
                    step={5}
                    label="Threshold"
                    unit="%"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </motion.div>
  );
}
