import { motion } from 'framer-motion';
import { getPHColor } from '../../styles/theme';

interface PHIndicatorProps {
  value: number;
}

export default function PHIndicator({ value }: PHIndicatorProps) {
  const clampedValue = Math.max(0, Math.min(14, value));
  const position = (clampedValue / 14) * 100;
  const color = getPHColor(clampedValue);

  return (
    <div className="w-full flex flex-col items-stretch gap-1.5">
      {/* Value label that tracks the marker */}
      <div className="relative h-6">
        <motion.div
          className="absolute -translate-x-1/2"
          animate={{ left: `${position}%` }}
          transition={{ type: 'spring', stiffness: 80, damping: 18 }}
        >
          <span
            className="text-sm font-bold tabular-nums"
            style={{ color }}
          >
            {clampedValue.toFixed(1)}
          </span>
        </motion.div>
      </div>

      {/* Gradient bar with marker */}
      <div className="relative">
        {/* pH gradient bar */}
        <div
          className="h-3 rounded-full w-full"
          style={{
            background:
              'linear-gradient(to right, #E63946 0%, #E63946 10%, #E76F51 28%, #E9C46A 42%, #52B788 47%, #52B788 53%, #1B9AAA 60%, #457B9D 71%, #6A4C93 85%, #6A4C93 100%)',
          }}
        />

        {/* Position marker */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
          animate={{ left: `${position}%` }}
          transition={{ type: 'spring', stiffness: 80, damping: 18 }}
        >
          {/* Outer ring (white border for contrast) */}
          <div
            className="w-5 h-5 rounded-full border-[2.5px] border-white shadow-md"
            style={{ backgroundColor: color }}
          />
        </motion.div>
      </div>

      {/* Scale labels */}
      <div className="flex justify-between mt-1">
        <span className="text-xs text-text-tertiary">Acidic</span>
        <span className="text-xs text-text-tertiary">Neutral</span>
        <span className="text-xs text-text-tertiary">Alkaline</span>
      </div>
    </div>
  );
}
