import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wifi, Bluetooth } from 'lucide-react';
import StatusBar from '../../components/layout/StatusBar';
import TopBar from '../../components/layout/TopBar';

const methods = [
  {
    id: 'wifi',
    icon: Wifi,
    title: 'WiFi Setup',
    subtitle: 'Best for home use — requires 2.4GHz network',
    path: '/setup/wifi',
    color: 'text-teal',
    bg: 'bg-teal-light/30',
  },
  {
    id: 'bluetooth',
    icon: Bluetooth,
    title: 'Bluetooth Setup',
    subtitle: 'Direct pairing — works anywhere',
    path: '/setup/bluetooth',
    color: 'text-green-primary',
    bg: 'bg-green-bg',
  },
];

export default function ConnectionMethodScreen() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col bg-bg"
    >
      <StatusBar />
      <TopBar title="Connect Your Pot" showBack onBack={() => navigate('/welcome')} />

      <div className="flex-1 px-5 pt-4 flex flex-col">
        <div className="flex flex-col gap-4">
          {methods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.button
                key={method.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(method.path)}
                className="bg-surface rounded-2xl p-5 flex items-start gap-4 text-left shadow-sm"
              >
                <div className={`w-12 h-12 rounded-xl ${method.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={24} className={method.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-text-primary mb-1">
                    {method.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-snug">
                    {method.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex-1" />

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate('/dashboard')}
          className="text-text-secondary text-sm font-medium py-4 mb-6 underline underline-offset-2"
        >
          Skip for now
        </motion.button>
      </div>
    </motion.div>
  );
}
