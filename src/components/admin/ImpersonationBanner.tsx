import { motion } from 'framer-motion';
import { Eye, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useSensorStore } from '../../store/useSensorStore';
import { useToastStore } from '../../store/useToastStore';

export default function ImpersonationBanner() {
  const navigate = useNavigate();
  const viewingAs = useAuthStore((s) => s.viewingAs);
  const stopImpersonation = useAuthStore((s) => s.stopImpersonation);
  const restoreSnapshot = useSensorStore((s) => s.restoreSnapshot);
  const showToast = useToastStore((s) => s.show);

  if (!viewingAs) return null;

  const handleExit = () => {
    restoreSnapshot();
    stopImpersonation();
    showToast(`Exited view-as for ${viewingAs.name}`, 'info');
    navigate('/admin');
  };

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
      className="absolute top-[44px] left-0 right-0 z-30 mx-2"
    >
      <div className="flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30">
        <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
          <Eye size={14} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80 leading-none">
            Viewing as
          </p>
          <p className="text-[13px] font-bold truncate leading-tight">
            {viewingAs.name}
          </p>
        </div>
        <button
          onClick={handleExit}
          className="flex items-center gap-1 text-[11px] font-semibold bg-white/15 hover:bg-white/25 active:scale-95 px-2.5 py-1.5 rounded-full transition-all"
        >
          Exit
          <X size={12} />
        </button>
      </div>
    </motion.div>
  );
}
