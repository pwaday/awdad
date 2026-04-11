import { motion } from 'framer-motion';

interface AmbientOrbsProps {
  variant?: 'green' | 'cool' | 'sunrise';
}

const VARIANTS: Record<NonNullable<AmbientOrbsProps['variant']>, string[]> = {
  green: ['#52B788', '#1B9AAA', '#95D5B2'],
  cool: ['#8ECAE6', '#1B9AAA', '#52B788'],
  sunrise: ['#F4E1A1', '#E9C46A', '#52B788'],
};

/**
 * Subtle animated colored blobs that drift around to give a screen
 * a more premium, ambient feel. Use as an absolutely-positioned
 * background — it pointer-events: none so it never blocks taps.
 */
export default function AmbientOrbs({ variant = 'green' }: AmbientOrbsProps) {
  const colors = VARIANTS[variant];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-16 -left-16 w-64 h-64 rounded-full blur-3xl opacity-25"
        style={{ background: colors[0] }}
        animate={{
          x: [0, 30, -10, 0],
          y: [0, 20, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-32 -right-20 w-72 h-72 rounded-full blur-3xl opacity-20"
        style={{ background: colors[1] }}
        animate={{
          x: [0, -20, 10, 0],
          y: [0, 30, 10, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-56 h-56 rounded-full blur-3xl opacity-15"
        style={{ background: colors[2] }}
        animate={{
          x: [0, 25, -15, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
