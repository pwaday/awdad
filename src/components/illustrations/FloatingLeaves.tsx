import { motion } from 'framer-motion';

interface FloatingLeavesProps {
  count?: number;
  className?: string;
}

/**
 * Decorative floating leaves rising slowly across the screen.
 * Use as an absolutely positioned background — pointer-events: none.
 */
export default function FloatingLeaves({ count = 8, className = '' }: FloatingLeavesProps) {
  // Pre-compute deterministic positions/timings so they don't reflow
  const leaves = Array.from({ length: count }, (_, i) => {
    const left = ((i * 37) % 100);
    const delay = (i * 1.7) % 6;
    const duration = 12 + ((i * 3) % 8);
    const size = 14 + ((i * 5) % 10);
    const drift = -10 + ((i * 11) % 30);
    return { left, delay, duration, size, drift, key: i };
  });

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.key}
          className="absolute"
          style={{ left: `${leaf.left}%`, bottom: -40 }}
          initial={{ y: 0, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: [-40, -700],
            x: [0, leaf.drift, -leaf.drift, 0],
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="white"
            opacity="0.5"
          >
            <path d="M12 2 C 6 6 4 12 8 18 C 12 14 14 8 12 2 Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
