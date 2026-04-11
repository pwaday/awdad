import type { ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface TopBarProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: ReactNode;
}

export default function TopBar({
  title,
  showBack = false,
  onBack,
  rightAction,
}: TopBarProps) {
  return (
    <div className="h-[56px] flex items-center justify-between px-4 relative">
      {/* Left section */}
      <div className="w-10 flex items-center justify-start z-10">
        {showBack && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-elevated transition-colors"
            aria-label="Go back"
          >
            <ChevronLeft size={24} className="text-text-primary" />
          </motion.button>
        )}
      </div>

      {/* Title */}
      <h1 className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-text-primary pointer-events-none">
        {title}
      </h1>

      {/* Right section */}
      <div className="w-10 flex items-center justify-end z-10">
        {rightAction}
      </div>
    </div>
  );
}
