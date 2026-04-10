import { useLocation, useNavigate } from 'react-router-dom';
import { House, Clock, Droplets, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface Tab {
  path: string;
  label: string;
  icon: LucideIcon;
}

const tabs: Tab[] = [
  { path: '/dashboard', label: 'Home', icon: House },
  { path: '/history', label: 'History', icon: Clock },
  { path: '/control', label: 'Control', icon: Droplets },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const activePath = tabs.find((tab) =>
    location.pathname.startsWith(tab.path)
  )?.path ?? '/dashboard';

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40">
      <nav className="h-[80px] backdrop-blur-xl bg-white/80 border-t border-white/20 flex items-start pt-2 px-2 pb-6">
        {tabs.map((tab) => {
          const isActive = activePath === tab.path;
          const Icon = tab.icon;

          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex-1 flex flex-col items-center gap-0.5 relative pt-1"
              aria-label={tab.label}
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute -top-2 w-5 h-[3px] rounded-full bg-green-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 2}
                className={
                  isActive ? 'text-green-primary' : 'text-text-tertiary'
                }
              />
              <span
                className={`text-[10px] font-medium ${
                  isActive ? 'text-green-primary' : 'text-text-tertiary'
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
