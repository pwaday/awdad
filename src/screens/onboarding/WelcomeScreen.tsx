import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout } from 'lucide-react';
import StatusBar from '../../components/layout/StatusBar';

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="h-full flex flex-col"
      style={{
        background: 'linear-gradient(135deg, #2D6A4F 0%, #1B9AAA 100%)',
      }}
    >
      <StatusBar dark />

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-28 h-28 rounded-full bg-white/15 flex items-center justify-center mb-8"
        >
          <Sprout size={64} className="text-white" strokeWidth={1.5} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-4xl font-bold text-white mb-3"
        >
          Verdant
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-white/80 text-lg text-center"
        >
          Smart care for thriving plants
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="px-8 pb-12"
      >
        <button
          onClick={() => navigate('/setup')}
          className="w-full h-14 bg-white text-green-primary font-semibold text-lg rounded-2xl active:scale-[0.97] transition-transform"
        >
          Get Started
        </button>
      </motion.div>
    </motion.div>
  );
}
