import { motion } from 'framer-motion';

interface PlantIllustrationProps {
  health: 'healthy' | 'thirsty' | 'critical';
  size?: number;
}

/**
 * A simple stylized SVG plant in a pot. The leaves sway, and the leaf
 * color shifts based on health (green when watered, yellowing when dry).
 */
export default function PlantIllustration({
  health,
  size = 110,
}: PlantIllustrationProps) {
  const leafColor =
    health === 'healthy' ? '#52B788' : health === 'thirsty' ? '#C4B856' : '#A07840';
  const leafDarkColor =
    health === 'healthy' ? '#2D6A4F' : health === 'thirsty' ? '#8A7A30' : '#6B4F1F';
  const stemColor = health === 'healthy' ? '#3A8559' : '#6E6033';

  return (
    <div style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="potGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D8AC7A" />
            <stop offset="100%" stopColor="#A87648" />
          </linearGradient>
          <linearGradient id="potRimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E4BB85" />
            <stop offset="100%" stopColor="#C49563" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={leafColor} />
            <stop offset="100%" stopColor={leafDarkColor} />
          </linearGradient>
          <radialGradient id="soilGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#5C3A20" />
            <stop offset="100%" stopColor="#3A2510" />
          </radialGradient>
        </defs>

        {/* Pot */}
        <path
          d="M 28 70 L 92 70 L 86 110 Q 86 114 82 114 L 38 114 Q 34 114 34 110 Z"
          fill="url(#potGrad)"
        />
        {/* Pot rim */}
        <ellipse cx="60" cy="70" rx="32" ry="6" fill="url(#potRimGrad)" />
        {/* Pot rim shine */}
        <ellipse cx="60" cy="68.5" rx="28" ry="2" fill="white" opacity="0.25" />

        {/* Soil */}
        <ellipse cx="60" cy="69" rx="28" ry="4" fill="url(#soilGrad)" />

        {/* Stem */}
        <path
          d="M 60 69 Q 58 50 60 30"
          stroke={stemColor}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Left leaves (swaying) */}
        <motion.g
          style={{ originX: '60px', originY: '65px' }}
          animate={{ rotate: [-1, 2, -1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 60 55 Q 38 50 30 32 Q 42 30 56 45 Q 60 50 60 55 Z"
            fill="url(#leafGrad)"
          />
          <path
            d="M 30 32 Q 42 36 56 45"
            stroke={leafDarkColor}
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </motion.g>

        {/* Right leaves (counter sway) */}
        <motion.g
          style={{ originX: '60px', originY: '60px' }}
          animate={{ rotate: [1, -2, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 60 50 Q 82 44 90 26 Q 78 24 64 40 Q 60 45 60 50 Z"
            fill="url(#leafGrad)"
          />
          <path
            d="M 90 26 Q 78 30 64 40"
            stroke={leafDarkColor}
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </motion.g>

        {/* Top leaf */}
        <motion.g
          style={{ originX: '60px', originY: '40px' }}
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 60 35 Q 50 18 60 8 Q 70 18 60 35 Z"
            fill="url(#leafGrad)"
          />
          <path
            d="M 60 12 L 60 32"
            stroke={leafDarkColor}
            strokeWidth="0.8"
            opacity="0.5"
          />
        </motion.g>

        {/* Smaller side leaves */}
        <motion.g
          style={{ originX: '60px', originY: '60px' }}
          animate={{ rotate: [0, 1.5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="48" cy="56" rx="6" ry="3" fill={leafColor} opacity="0.85" transform="rotate(-30 48 56)" />
          <ellipse cx="72" cy="56" rx="6" ry="3" fill={leafColor} opacity="0.85" transform="rotate(30 72 56)" />
        </motion.g>
      </svg>
    </div>
  );
}
