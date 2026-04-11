import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Wifi, Bluetooth, Leaf, FlaskConical, Info, LogOut, User } from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Toggle from '../../components/ui/Toggle';
import Slider from '../../components/ui/Slider';
import { useSensorStore } from '../../store/useSensorStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useToastStore } from '../../store/useToastStore';
import { plantCatalog } from '../../data/mockPlants';

type NotifPrefs = {
  lowMoisture: boolean;
  bacteria: boolean;
  phAlert: boolean;
  wateringComplete: boolean;
  weeklySummary: boolean;
};

export default function SettingsScreen() {
  const navigate = useNavigate();
  const { plantName, plantType, potName, setPotName, isConnected, connectionType, demoMode, toggleDemoMode } =
    useSensorStore();
  const user = useAuthStore((s) => s.user);
  const viewingAs = useAuthStore((s) => s.viewingAs);
  const signOut = useAuthStore((s) => s.signOut);
  const showToast = useToastStore((s) => s.show);
  const displayUser = viewingAs ?? user;

  const handleSignOut = () => {
    signOut();
    showToast('Signed out', 'info');
    navigate('/signin', { replace: true });
  };

  const [isEditingPot, setIsEditingPot] = useState(false);
  const [potInput, setPotInput] = useState(potName);
  const [threshold, setThreshold] = useState(35);
  const [notifPrefs, setNotifPrefs] = useState<NotifPrefs>({
    lowMoisture: true,
    bacteria: true,
    phAlert: true,
    wateringComplete: true,
    weeklySummary: true,
  });

  const currentPlant = plantCatalog.find((p) => p.id === plantType);
  const ConnectionIcon = connectionType === 'bluetooth' ? Bluetooth : Wifi;

  const savePotName = () => {
    if (potInput.trim()) {
      setPotName(potInput.trim());
      showToast('Pot name updated', 'success');
    } else {
      setPotInput(potName);
    }
    setIsEditingPot(false);
  };

  const togglePref = (key: keyof NotifPrefs) => {
    setNotifPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Settings" />

      <div className="px-4 pt-2 pb-4 flex flex-col gap-4">
        {/* Account */}
        {displayUser && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
              Account
            </p>
            <Card padding="sm" className="relative overflow-hidden">
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-green-primary/15 to-teal/15 blur-2xl" />
              <div className="relative flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-primary to-teal flex items-center justify-center shadow-md">
                  <User size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-text-primary truncate">
                      {displayUser.name}
                    </p>
                    {displayUser.role === 'admin' && !viewingAs && (
                      <Badge variant="success" size="sm">
                        Admin
                      </Badge>
                    )}
                    {viewingAs && (
                      <Badge variant="warning" size="sm">
                        Impersonating
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary truncate">{displayUser.email}</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Plant Profile */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Plant
          </p>
          <Card padding="sm" onClick={() => navigate('/settings/plant')}>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-green-bg flex items-center justify-center text-xl">
                {currentPlant?.emoji ?? '\uD83C\uDF3F'}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary">{plantName}</p>
                <p className="text-xs text-text-secondary">{currentPlant?.name ?? 'Fern'}</p>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </div>
          </Card>
        </div>

        {/* Pot */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Pot
          </p>
          <Card padding="sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-surface-elevated flex items-center justify-center">
                <Leaf size={18} className="text-green-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-text-tertiary mb-0.5">Pot Name</p>
                {isEditingPot ? (
                  <input
                    autoFocus
                    value={potInput}
                    onChange={(e) => setPotInput(e.target.value)}
                    onBlur={savePotName}
                    onKeyDown={(e) => e.key === 'Enter' && savePotName()}
                    className="w-full text-sm font-semibold text-text-primary bg-transparent outline-none border-b border-green-primary"
                  />
                ) : (
                  <button
                    onClick={() => {
                      setPotInput(potName);
                      setIsEditingPot(true);
                    }}
                    className="text-sm font-semibold text-text-primary text-left"
                  >
                    {potName}
                  </button>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Connection */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Connection
          </p>
          <Card padding="sm">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  isConnected ? 'bg-green-bg text-green-primary' : 'bg-danger-light text-danger'
                }`}
              >
                <ConnectionIcon size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary">
                  {connectionType === 'bluetooth' ? 'Bluetooth' : 'WiFi'}
                </p>
                <p className="text-xs text-text-secondary">
                  {isConnected ? 'Strong signal' : 'Disconnected'}
                </p>
              </div>
              <Badge variant={isConnected ? 'success' : 'danger'} size="sm">
                {isConnected ? 'Online' : 'Offline'}
              </Badge>
            </div>
          </Card>
        </div>

        {/* Notifications */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Notifications
          </p>
          <Card padding="sm">
            <div className="flex flex-col gap-3">
              {[
                { key: 'lowMoisture' as const, label: 'Low Moisture Alerts' },
                { key: 'bacteria' as const, label: 'Bacteria Detection' },
                { key: 'phAlert' as const, label: 'pH Alerts' },
                { key: 'wateringComplete' as const, label: 'Watering Complete' },
                { key: 'weeklySummary' as const, label: 'Weekly Summary' },
              ].map((item, idx, arr) => (
                <div key={item.key}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-primary">{item.label}</span>
                    <Toggle checked={notifPrefs[item.key]} onChange={() => togglePref(item.key)} />
                  </div>
                  {idx < arr.length - 1 && <div className="h-px bg-surface-elevated mt-3" />}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Smart Watering Threshold */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Smart Watering
          </p>
          <Card padding="md">
            <Slider
              value={threshold}
              onChange={setThreshold}
              min={20}
              max={80}
              step={5}
              label="Auto-water when below"
              unit="%"
            />
          </Card>
        </div>

        {/* Demo Mode */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Developer
          </p>
          <Card padding="sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-amber-light/50 flex items-center justify-center">
                <FlaskConical size={18} className="text-amber" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary">Demo Mode</p>
                <p className="text-xs text-text-secondary">Accelerates sensor simulation</p>
              </div>
              <Toggle checked={demoMode} onChange={toggleDemoMode} />
            </div>
          </Card>
        </div>

        {/* My Pots link */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            Devices
          </p>
          <Card padding="sm" onClick={() => navigate('/pots')}>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-green-bg flex items-center justify-center">
                <Leaf size={18} className="text-green-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary">My Pots</p>
                <p className="text-xs text-text-secondary">Manage all your pots</p>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </div>
          </Card>
        </div>

        {/* About */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
            About
          </p>
          <Card padding="sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-surface-elevated flex items-center justify-center">
                <Info size={18} className="text-text-secondary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary">Verdant</p>
                <p className="text-xs text-text-secondary">v1.0.0 — Smart Plant Care System</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sign Out */}
        <div className="mt-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleSignOut}
            className="w-full h-12 rounded-xl bg-danger/10 border border-danger/30 text-danger font-semibold text-sm flex items-center justify-center gap-2 hover:bg-danger/15 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
