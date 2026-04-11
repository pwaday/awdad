import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useToastStore, type ToastVariant } from '../../store/useToastStore';

const VARIANT_STYLES: Record<
  ToastVariant,
  { bg: string; border: string; iconColor: string; Icon: typeof Info }
> = {
  success: {
    bg: 'bg-emerald-50/95',
    border: 'border-emerald-200',
    iconColor: 'text-emerald-600',
    Icon: CheckCircle2,
  },
  info: {
    bg: 'bg-sky-50/95',
    border: 'border-sky-200',
    iconColor: 'text-sky-600',
    Icon: Info,
  },
  warning: {
    bg: 'bg-amber-50/95',
    border: 'border-amber-200',
    iconColor: 'text-amber-600',
    Icon: AlertTriangle,
  },
  error: {
    bg: 'bg-rose-50/95',
    border: 'border-rose-200',
    iconColor: 'text-rose-600',
    Icon: XCircle,
  },
};

export default function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[50px] z-50 flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = VARIANT_STYLES[toast.variant];
          const Icon = style.Icon;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className={`pointer-events-auto w-full max-w-[320px] flex items-start gap-2.5 px-3.5 py-3 rounded-2xl backdrop-blur-xl border shadow-lg ${style.bg} ${style.border}`}
            >
              <Icon size={18} className={`flex-shrink-0 mt-0.5 ${style.iconColor}`} />
              <p className="flex-1 text-[13px] font-medium text-text-primary leading-snug">
                {toast.message}
              </p>
              <button
                onClick={() => dismiss(toast.id)}
                className="flex-shrink-0 text-text-tertiary hover:text-text-primary transition-colors -mr-1 -mt-0.5"
                aria-label="Dismiss"
              >
                <X size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
