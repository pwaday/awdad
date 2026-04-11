import { useEffect, useMemo, useState } from 'react';
import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { getMoistureColor } from '../../styles/theme';

interface MoistureGaugeProps {
  value: number;
  size: 'sm' | 'lg';
  animate?: boolean;
}

const sizeConfig = {
  sm: {
    diameter: 120,
    strokeWidth: 10,
    fontSize: 'text-2xl',
    labelSize: 'text-xs',
    glowRadius: 6,
  },
  lg: {
    diameter: 200,
    strokeWidth: 14,
    fontSize: 'text-4xl',
    labelSize: 'text-sm',
    glowRadius: 10,
  },
} as const;

export default function MoistureGauge({
  value,
  size,
  animate = true,
}: MoistureGaugeProps) {
  const clampedValue = Math.max(0, Math.min(100, value));
  const config = sizeConfig[size];
  const color = getMoistureColor(clampedValue);
  const isLow = clampedValue < 35;

  const radius = (config.diameter - config.strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // 270 degree arc = 3/4 of the full circumference
  const arcLength = circumference * (270 / 360);
  const filledLength = arcLength * (clampedValue / 100);
  const dashOffset = arcLength - filledLength;

  // Center of the SVG
  const cx = config.diameter / 2;
  const cy = config.diameter / 2;

  // Rotation: the arc starts from bottom-left. A 270-degree arc with a 90-degree
  // gap at the bottom means we rotate 135 degrees (so the gap centers at the bottom).
  const startAngle = 135;

  // Animated spring value for smooth transitions
  const springValue = useSpring(animate ? 0 : clampedValue, {
    stiffness: 60,
    damping: 20,
    mass: 1,
  });

  // Update spring target when value changes
  useMemo(() => {
    springValue.set(clampedValue);
  }, [clampedValue, springValue]);

  const animatedOffset: MotionValue<number> = useTransform(springValue, (v: number) => {
    const filled = arcLength * (v / 100);
    return arcLength - filled;
  });

  // Generate the glow filter ID unique to this instance
  const filterId = useMemo(
    () => `moisture-glow-${Math.random().toString(36).slice(2, 9)}`,
    [],
  );

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: config.diameter, height: config.diameter }}>
        <svg
          width={config.diameter}
          height={config.diameter}
          viewBox={`0 0 ${config.diameter} ${config.diameter}`}
          className="overflow-visible"
        >
          <defs>
            {/* Glow filter that matches arc color */}
            <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation={config.glowRadius}
                floodColor={color}
                floodOpacity="0.4"
              />
            </filter>
          </defs>

          {/* Background track arc */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="var(--color-surface-elevated)"
            strokeWidth={config.strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
            transform={`rotate(${startAngle} ${cx} ${cy})`}
            className="opacity-60"
          />

          {/* Animated foreground arc */}
          <motion.circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={config.strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={animate ? animatedOffset : dashOffset}
            strokeLinecap="round"
            transform={`rotate(${startAngle} ${cx} ${cy})`}
            filter={`url(#${filterId})`}
          />

          {/* Low moisture pulse ring */}
          {isLow && animate && (
            <motion.circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeDasharray={`${arcLength} ${circumference}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              transform={`rotate(${startAngle} ${cx} ${cy})`}
              animate={{
                opacity: [0.6, 0, 0.6],
                strokeWidth: [2, config.strokeWidth + 8, 2],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </svg>

        {/* Center text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`${config.fontSize} font-bold text-text-primary leading-none`}
          >
            {animate ? <AnimatedNumber value={springValue} /> : clampedValue}
            <span className={`${size === 'lg' ? 'text-xl' : 'text-sm'} font-medium text-text-secondary`}>
              %
            </span>
          </span>
          <span className={`${config.labelSize} text-text-secondary mt-1`}>
            Moisture
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Subscribes to a MotionValue and renders its rounded value as text.
 */
function AnimatedNumber({ value }: { value: MotionValue<number> }) {
  const [display, setDisplay] = useState(() => Math.round(value.get()));
  useEffect(() => {
    const unsubscribe = value.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
    return unsubscribe;
  }, [value]);
  return <>{display}</>;
}
