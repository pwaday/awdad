import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bluetooth, Check } from 'lucide-react';
import StatusBar from '../../components/layout/StatusBar';
import TopBar from '../../components/layout/TopBar';
import Button from '../../components/ui/Button';
import { useConnectionSimulation } from '../../hooks/useConnectionSimulation';

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-3 py-4">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              step === current
                ? 'bg-green-primary text-white'
                : step < current
                ? 'bg-green-light text-white'
                : 'bg-surface-elevated text-text-tertiary'
            }`}
          >
            {step < current ? <Check size={16} /> : step}
          </div>
          {step < 3 && (
            <div
              className={`w-8 h-[2px] rounded-full ${
                step < current ? 'bg-green-light' : 'bg-surface-elevated'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function BluetoothSetupScreen() {
  const navigate = useNavigate();
  const { simulateConnection } = useConnectionSimulation();
  const [step, setStep] = useState(1);
  const [deviceFound, setDeviceFound] = useState(false);
  const [connected, setConnected] = useState(false);

  // Step 1: Simulate searching and finding a device after 2s
  useEffect(() => {
    if (step === 1) {
      setDeviceFound(false);
      const timeout = setTimeout(() => setDeviceFound(true), 2000);
      return () => clearTimeout(timeout);
    }
  }, [step]);

  const handlePair = async () => {
    setStep(2);
    await simulateConnection('bluetooth');
    setStep(3);
    setTimeout(() => setConnected(true), 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col bg-bg"
    >
      <StatusBar />
      <TopBar
        title="Bluetooth Setup"
        showBack
        onBack={() => (step > 1 ? setStep(step - 1) : navigate('/setup'))}
      />
      <StepIndicator current={step} />

      <div className="flex-1 px-5 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center py-8"
            >
              {/* Pulsing radar animation */}
              <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                <motion.div
                  className="absolute w-full h-full rounded-full border-2 border-teal/20"
                  animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.div
                  className="absolute w-3/4 h-3/4 rounded-full border-2 border-teal/30"
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
                />
                <motion.div
                  className="absolute w-1/2 h-1/2 rounded-full border-2 border-teal/40"
                  animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 1 }}
                />
                <div className="w-16 h-16 rounded-full bg-teal-light/30 flex items-center justify-center z-10">
                  <Bluetooth size={28} className="text-teal" />
                </div>
              </div>

              <p className="text-text-secondary font-medium mb-6">
                {deviceFound ? 'Device found!' : 'Searching for devices...'}
              </p>

              <AnimatePresence>
                {deviceFound && (
                  <motion.button
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    onClick={handlePair}
                    className="w-full bg-surface rounded-xl p-4 flex items-center gap-3 text-left active:scale-[0.98] transition-transform shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-green-bg flex items-center justify-center">
                      <Bluetooth size={20} className="text-green-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-text-primary">Verdant Pot #1</p>
                      <p className="text-xs text-text-secondary">Ready to pair</p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-light animate-pulse" />
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center justify-center py-16 gap-6"
            >
              <div className="relative">
                <motion.div
                  className="w-20 h-20 rounded-full border-4 border-surface-elevated border-t-green-primary"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <p className="text-text-secondary font-medium">Pairing with Verdant Pot #1...</p>
              <div className="w-full max-w-[200px]">
                <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-green-primary rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2.5, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center justify-center py-16 gap-6"
            >
              <AnimatePresence mode="wait">
                {!connected ? (
                  <motion.div
                    key="pairing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 rounded-full border-4 border-surface-elevated border-t-green-primary"
                    />
                    <p className="text-text-secondary font-medium">Finalizing...</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="connected"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-bg flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
                      >
                        <Check size={40} className="text-green-primary" strokeWidth={3} />
                      </motion.div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-text-primary mb-1">Connected!</h3>
                      <p className="text-sm text-text-secondary">
                        Successfully paired with Verdant Pot #1
                      </p>
                    </div>
                    <Button
                      fullWidth
                      size="lg"
                      onClick={() => navigate('/dashboard')}
                      className="mt-4"
                    >
                      Continue to Dashboard
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
