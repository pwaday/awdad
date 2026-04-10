import { motion } from 'framer-motion';

type ProgressBarHeight = 'sm' | 'md';

interface ProgressBarProps {
  value: number;
  color?: string;
  height?: ProgressBarHeight;
  showLabel?: boolean;
}

const heightClasses: Record<ProgressBarHeight, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
};

export default function ProgressBar({
  value,
  color = 'bg-green-primary',
  height = 'md',
  showLabel = false,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-end mb-1">
          <span className="text-xs font-medium text-text-secondary">
            {Math.round(clampedValue)}%
          </span>
        </div>
      )}
      <div
        className={`w-full rounded-full bg-surface-elevated overflow-hidden ${heightClasses[height]}`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
