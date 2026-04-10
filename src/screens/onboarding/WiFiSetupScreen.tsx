import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Eye, EyeOff, Check, Lock } from 'lucide-react';
import StatusBar from '../../components/layout/StatusBar';
import TopBar from '../../components/layout/TopBar';
import Button from '../../components/ui/Button';
import { useConnectionSimulation } from '../../hooks/useConnectionSimulation';

const mockNetworks = [
  { name: 'HomeNet_5G', strength: 3, secured: true },
  { name: 'CoffeeShop_WiFi', strength: 2, secured: false },
  { name: 'Office_Network', strength: 3, secured: true },
  { name: 'Neighbor_WiFi', strength: 1, secured: true },
  { name: 'Guest_Network', strength: 2, secured: false },
];

function SignalBars({ strength }: { strength: number }) {
  return (
    <div className="flex items-end gap-[2px] h-4">
      {[1, 2, 3].map((bar) => (
        <div
          key={bar}
          className={`w-[3px] rounded-full ${
            bar <= strength ? 'bg-green-primary' : 'bg-text-tertiary/30'
          }`}
          style={{ height: `${bar * 5 + 2}px` }}
        />
      ))}
    </div>
  );
}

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

export default function WiFiSetupScreen() {
  const navigate = useNavigate();
  const { simulateConnection } = useConnectionSimulation();
  const [step, setStep] = useState(1);
  const [selectedNetwork, setSelectedNetwork] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [connected, setConnected] = useState(false);

  const handleNetworkSelect = (name: string) => {
    setSelectedNetwork(name);
    setStep(2);
  };

  const handleConnect = async () => {
    setStep(3);
    await simulateConnection('wifi');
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
      <TopBar title="WiFi Setup" showBack onBack={() => step > 1 ? setStep(step - 1) : navigate('/setup')} />
      <StepIndicator current={step} />

      <div className="flex-1 px-5 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-2"
            >
              <h2 className="text-lg font-semibold text-text-primary mb-2">
                Select Network
              </h2>
              {mockNetworks.map((network) => (
                <button
                  key={network.name}
                  onClick={() => handleNetworkSelect(network.name)}
                  className="bg-surface rounded-xl p-4 flex items-center gap-3 text-left active:scale-[0.98] transition-transform"
                >
                  <Wifi size={20} className="text-teal flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-text-primary">
                      {network.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {network.secured && <Lock size={12} className="text-text-tertiary" />}
                    <SignalBars strength={network.strength} />
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h2 className="text-lg font-semibold text-text-primary">
                Enter Password
              </h2>
              <p className="text-sm text-text-secondary">
                Connecting to <span className="font-semibold text-text-primary">{selectedNetwork}</span>
              </p>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="WiFi password"
                  className="w-full h-12 bg-surface rounded-xl px-4 pr-12 text-sm text-text-primary border border-surface-elevated focus:border-green-primary focus:outline-none transition-colors"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <Button
                fullWidth
                size="lg"
                onClick={handleConnect}
                disabled={!password}
              >
                Connect
              </Button>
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
                    key="connecting"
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
                    <p className="text-text-secondary font-medium">Connecting...</p>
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
                        Successfully connected to {selectedNetwork}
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
