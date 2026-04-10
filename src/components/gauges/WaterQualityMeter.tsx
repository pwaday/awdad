import { useMemo } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Droplets } from 'lucide-react';
import { getQualityColor, getQualityLabel } from '../../styles/theme';

interface WaterQualityMeterProps {
  value: number;
}

const DIAMETER = 80;
const STROKE_WIDTH = 6;
const RADIUS = (DIAMETER - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function WaterQualityMeter({ value }: WaterQualityMeterProps) {
  const clampedValue = Math.max(0, Math.min(100, value));
  const color = getQualityColor(clampedValue);
  const label = getQualityLabel(clampedValue);

  const filledLength = CIRCUMFERENCE * (clampedValue / 100);
  const dashOffset = CIRCUMFERENCE - filledLength;

  const cx = DIAMETER / 2;
  const cy = DIAMETER / 2;

  // Animated spring value
  const springValue = useSpring(0, {
    stiffness: 60,
    damping: 20,
    mass: 1,
  });

  useMemo(() => {
    springValue.set(clampedValue);
  }, [clampedValue, springValue]);

  const animatedOffset = useTransform(springValue, (v: number) => {
    const filled = CIRCUMFERENCE * (v / 100);
    return CIRCUMFERENCE - filled;
  });

  const filterId = useMemo(
    () => `quality-glow-${Math.random().toString(36).slice(2, 9)}`,
    [],
  );

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: DIAMETER, height: DIAMETER }}>
        <svg
          width={DIAMETER}
          height={DIAMETER}
          viewBox={`0 0 ${DIAMETER} ${DIAMETER}`}
          className="overflow-visible"
        >
          <defs>
            <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="3"
                floodColor={color}
                floodOpacity="0.3"
              />
            </filter>
          </defs>

          {/* Background track — full circle */}
          <circle
            cx={cx}
            cy={cy}
            r={RADIUS}
            fill="none"
            stroke="var(--color-surface-elevated)"
            strokeWidth={STROKE_WIDTH}
            className="opacity-50"
          />

          {/* Animated foreground arc — starts from 12 o'clock */}
          <motion.circle
            cx={cx}
            cy={cy}
            r={RADIUS}
            fill="none"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={animatedOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${cx} ${cy})`}
            filter={`url(#${filterId})`}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <Droplets size={14} style={{ color }} />
          <span
            className="text-base font-bold leading-none tabular-nums"
            style={{ color }}
          >
            {clampedValue}
          </span>
        </div>
      </div>

      {/* Label below */}
      <span
        className="text-xs font-semibold"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  );
}
