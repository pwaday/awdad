import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Sprout,
  AlertTriangle,
  Activity,
  Search,
  Eye,
  Wifi,
  WifiOff,
  Bluetooth,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { mockUsers, getUserAvatarInitials, type MockUser } from '../../data/mockUsers';
import { useAuthStore } from '../../store/useAuthStore';
import { useSensorStore } from '../../store/useSensorStore';
import { useToastStore } from '../../store/useToastStore';

function formatLastActive(minutes: number): string {
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function AdminScreen() {
  const navigate = useNavigate();
  const startImpersonation = useAuthStore((s) => s.startImpersonation);
  const saveCurrentAsSnapshot = useSensorStore((s) => s.saveCurrentAsSnapshot);
  const loadSnapshot = useSensorStore((s) => s.loadSnapshot);
  const showToast = useToastStore((s) => s.show);

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'idle' | 'offline'>('all');

  const metrics = useMemo(() => {
    const total = mockUsers.length;
    const active = mockUsers.filter((u) => u.status === 'active').length;
    const alerts = mockUsers.filter(
      (u) => u.pot.bacteriaDetected || u.pot.moisture < 30 || u.pot.waterLevel < 20
    ).length;
    const onlinePots = mockUsers.filter((u) => u.pot.isConnected).length;
    return { total, active, alerts, onlinePots };
  }, []);

  const filteredUsers = useMemo(() => {
    return mockUsers.filter((u) => {
      if (statusFilter !== 'all' && u.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      }
      return true;
    });
  }, [query, statusFilter]);

  const handleViewAs = (user: MockUser) => {
    saveCurrentAsSnapshot();
    loadSnapshot({
      moisture: user.pot.moisture,
      pH: user.pot.pH,
      waterQuality: user.pot.waterQuality,
      bacteriaDetected: user.pot.bacteriaDetected,
      isConnected: user.pot.isConnected,
      connectionType: user.pot.connectionType,
      lastWatered: user.pot.lastWateredHoursAgo
        ? new Date(Date.now() - user.pot.lastWateredHoursAgo * 3600 * 1000)
        : null,
      waterLevel: user.pot.waterLevel,
      plantName: user.pot.plantName,
      plantType: user.pot.plantType,
      potName: user.pot.potName,
    });
    startImpersonation({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
    showToast(`Viewing as ${user.name}`, 'info');
    navigate('/dashboard');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Admin Panel" />

      {/* Hero header with admin badge */}
      <div className="px-4 pt-1">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 text-white shadow-xl shadow-violet-500/25"
        >
          {/* Decorative orbs */}
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 blur-2xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck size={16} className="opacity-90" />
              <span className="text-[11px] font-bold uppercase tracking-widest opacity-80">
                Admin Dashboard
              </span>
            </div>
            <h2 className="text-xl font-bold mb-0.5">System Overview</h2>
            <p className="text-xs text-white/80">
              Monitor users, pots, and alerts across Verdant.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Metrics grid */}
      <div className="px-4 pt-4 grid grid-cols-2 gap-3">
        <MetricCard
          delay={0.05}
          icon={Users}
          label="Total Users"
          value={metrics.total}
          gradient="from-emerald-500 to-teal-500"
        />
        <MetricCard
          delay={0.1}
          icon={Activity}
          label="Active Now"
          value={metrics.active}
          gradient="from-sky-500 to-indigo-500"
        />
        <MetricCard
          delay={0.15}
          icon={Sprout}
          label="Online Pots"
          value={metrics.onlinePots}
          gradient="from-lime-500 to-emerald-500"
        />
        <MetricCard
          delay={0.2}
          icon={AlertTriangle}
          label="Alerts"
          value={metrics.alerts}
          gradient="from-amber-500 to-orange-500"
        />
      </div>

      {/* Search */}
      <div className="px-4 pt-5">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface-elevated text-sm text-text-primary placeholder:text-text-tertiary outline-none focus:ring-2 focus:ring-green-primary/30 transition-all"
          />
        </div>
      </div>

      {/* Status filter chips */}
      <div className="px-4 pt-3 flex gap-2 overflow-x-auto no-scrollbar">
        {(['all', 'active', 'idle', 'offline'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              statusFilter === s
                ? 'bg-green-primary text-white shadow-sm'
                : 'bg-surface-elevated text-text-secondary'
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* User list */}
      <div className="px-4 pt-3 pb-4 flex flex-col gap-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary px-1">
          Users ({filteredUsers.length})
        </p>
        {filteredUsers.length === 0 ? (
          <Card padding="md">
            <p className="text-sm text-text-tertiary text-center py-4">No users match your filters</p>
          </Card>
        ) : (
          filteredUsers.map((user, idx) => (
            <UserListItem
              key={user.id}
              user={user}
              delay={idx * 0.04}
              onViewAs={() => handleViewAs(user)}
            />
          ))
        )}
      </div>
    </motion.div>
  );
}

interface MetricCardProps {
  icon: typeof Users;
  label: string;
  value: number;
  gradient: string;
  delay: number;
}

function MetricCard({ icon: Icon, label, value, gradient, delay }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="relative overflow-hidden rounded-2xl bg-surface p-3.5 shadow-sm border border-surface-elevated"
    >
      <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-xl`} />
      <div className={`relative w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-2 shadow-sm`}>
        <Icon size={16} className="text-white" />
      </div>
      <p className="relative text-2xl font-bold text-text-primary leading-none">{value}</p>
      <p className="relative text-[11px] font-medium text-text-secondary mt-1">{label}</p>
    </motion.div>
  );
}

interface UserListItemProps {
  user: MockUser;
  delay: number;
  onViewAs: () => void;
}

function UserListItem({ user, delay, onViewAs }: UserListItemProps) {
  const initials = getUserAvatarInitials(user.name);
  const hasAlert = user.pot.bacteriaDetected || user.pot.moisture < 30 || user.pot.waterLevel < 20;

  const ConnIcon = !user.pot.isConnected
    ? WifiOff
    : user.pot.connectionType === 'bluetooth'
    ? Bluetooth
    : Wifi;

  const statusDotColor =
    user.status === 'active'
      ? 'bg-emerald-500'
      : user.status === 'idle'
      ? 'bg-amber-500'
      : 'bg-gray-400';

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
    >
      <Card padding="sm">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className={`w-11 h-11 rounded-full ${user.avatarColor} flex items-center justify-center text-white text-sm font-bold shadow-sm`}
            >
              {initials}
            </div>
            <div
              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${statusDotColor}`}
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold text-text-primary truncate">{user.name}</p>
              {hasAlert && (
                <Badge variant="warning" size="sm">
                  <span className="flex items-center gap-1">
                    <AlertTriangle size={9} />
                    Alert
                  </span>
                </Badge>
              )}
            </div>
            <p className="text-[11px] text-text-tertiary truncate">{user.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <ConnIcon size={10} className="text-text-tertiary" />
                <span className="text-[10px] text-text-tertiary truncate">{user.pot.potName}</span>
              </div>
              <span className="text-[10px] text-text-tertiary">·</span>
              <span className="text-[10px] text-text-tertiary">
                {formatLastActive(user.lastActiveMinutesAgo)}
              </span>
            </div>
          </div>

          {/* View as button */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={onViewAs}
            className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-violet-500/10 text-violet-600 text-[11px] font-semibold hover:bg-violet-500/20 transition-colors"
            aria-label={`View as ${user.name}`}
          >
            <Eye size={12} />
            View
            <ChevronRight size={11} />
          </motion.button>
        </div>
      </Card>
    </motion.div>
  );
}
