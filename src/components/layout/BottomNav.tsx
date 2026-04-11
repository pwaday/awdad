import { useLocation, useNavigate } from 'react-router-dom';
import { House, Clock, Droplets, Settings, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

interface Tab {
  path: string;
  label: string;
  icon: LucideIcon;
  adminOnly?: boolean;
}

const baseTabs: Tab[] = [
  { path: '/dashboard', label: 'Home', icon: House },
  { path: '/history', label: 'History', icon: Clock },
  { path: '/control', label: 'Control', icon: Droplets },
  { path: '/settings', label: 'Settings', icon: Settings },
  { path: '/admin', label: 'Admin', icon: ShieldCheck, adminOnly: true },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const viewingAs = useAuthStore((s) => s.viewingAs);
  // Admin tab visible only to real admins who aren't currently impersonating.
  const isAdmin = user?.role === 'admin' && !viewingAs;
  const tabs = baseTabs.filter((t) => !t.adminOnly || isAdmin);

  const activePath = tabs.find((tab) =>
    location.pathname.startsWith(tab.path)
  )?.path ?? '/dashboard';

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40">
      {/* Top fade for content underneath */}
      <div className="absolute -top-6 left-0 right-0 h-6 bg-gradient-to-t from-white/80 to-transparent pointer-events-none" />
      <nav className="h-[80px] backdrop-blur-2xl bg-white/85 border-t border-white/40 flex items-start pt-2 px-2 pb-6 shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.12)]">
        {tabs.map((tab) => {
          const isActive = activePath === tab.path;
          const Icon = tab.icon;
          const isAdminTab = tab.path === '/admin';

          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex-1 flex flex-col items-center gap-0.5 relative pt-1"
              aria-label={tab.label}
            >
              {isActive && (
                <>
                  <motion.div
                    layoutId="bottomNavGlow"
                    className={`absolute -top-1 w-12 h-12 rounded-full blur-xl ${
                      isAdminTab ? 'bg-violet-500/40' : 'bg-green-primary/30'
                    }`}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className={`absolute -top-2 w-6 h-[3px] rounded-full ${
                      isAdminTab ? 'bg-violet-600' : 'bg-green-primary'
                    }`}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                </>
              )}
              <Icon
                size={22}
                strokeWidth={isActive ? 2.6 : 2}
                className={`relative ${
                  isActive
                    ? isAdminTab
                      ? 'text-violet-600'
                      : 'text-green-primary'
                    : 'text-text-tertiary'
                }`}
              />
              <span
                className={`relative text-[10px] font-semibold ${
                  isActive
                    ? isAdminTab
                      ? 'text-violet-600'
                      : 'text-green-primary'
                    : 'text-text-tertiary'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
