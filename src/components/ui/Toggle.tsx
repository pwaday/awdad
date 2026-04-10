import { motion } from 'framer-motion';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export default function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
      {label && (
        <span className="text-sm font-medium text-text-primary">{label}</span>
      )}
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`
          relative w-[52px] h-[30px] rounded-full p-[3px]
          transition-colors duration-200 flex-shrink-0
          ${checked ? 'bg-green-primary' : 'bg-surface-elevated'}
        `}
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`
            w-[24px] h-[24px] rounded-full bg-white shadow-md
            ${checked ? 'ml-auto' : 'ml-0'}
          `}
        />
      </button>
    </label>
  );
}
