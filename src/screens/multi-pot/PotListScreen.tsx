import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Wifi, Bluetooth, X } from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import { useSensorStore } from '../../store/useSensorStore';

interface PotSummary {
  id: string;
  name: string;
  plantEmoji: string;
  plantName: string;
  moisture: number;
  status: 'healthy' | 'needs_water' | 'critical';
  connection: 'wifi' | 'bluetooth';
}

export default function PotListScreen() {
  const navigate = useNavigate();
  const { potName, plantType, moisture, connectionType } = useSensorStore();
  const [showModal, setShowModal] = useState(false);

  const plantEmojis: Record<string, string> = {
    fern: '\uD83C\uDF3F',
    succulent: '\uD83E\uDEB4',
    basil: '\uD83C\uDF3E',
    monstera: '\uD83C\uDF31',
    cactus: '\uD83C\uDF35',
    orchid: '\uD83C\uDF3A',
    'snake-plant': '\uD83C\uDF3F',
    pothos: '\uD83C\uDF43',
  };

  const currentPot: PotSummary = {
    id: 'current',
    name: potName,
    plantEmoji: plantEmojis[plantType] ?? '\uD83C\uDF3F',
    plantName: plantType,
    moisture,
    status: moisture < 25 ? 'critical' : moisture < 40 ? 'needs_water' : 'healthy',
    connection: connectionType ?? 'wifi',
  };

  const mockOtherPots: PotSummary[] = [
    {
      id: 'kitchen',
      name: 'Kitchen Herb',
      plantEmoji: '\uD83C\uDF3E',
      plantName: 'Basil',
      moisture: 72,
      status: 'healthy',
      connection: 'wifi',
    },
    {
      id: 'bedroom',
      name: 'Bedroom Snake',
      plantEmoji: '\uD83C\uDF3F',
      plantName: 'Snake Plant',
      moisture: 28,
      status: 'needs_water',
      connection: 'bluetooth',
    },
  ];

  const allPots = [currentPot, ...mockOtherPots];

  const handlePotClick = (pot: PotSummary) => {
    if (pot.id === 'current') {
      navigate('/dashboard');
    } else {
      setShowModal(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="My Pots" showBack onBack={() => navigate('/settings')} />

      <div className="px-4 pb-4">
        <p className="text-xs text-text-secondary mb-3">
          {allPots.length} pot{allPots.length !== 1 ? 's' : ''} connected
        </p>

        <div className="grid grid-cols-2 gap-3">
          {allPots.map((pot, i) => {
            const ConnIcon = pot.connection === 'bluetooth' ? Bluetooth : Wifi;
            const isCurrent = pot.id === 'current';
            return (
              <motion.div
                key={pot.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.25 }}
              >
                <Card
                  padding="md"
                  onClick={() => handlePotClick(pot)}
                  className={`h-full ${
                    isCurrent ? 'border-2 border-green-primary' : 'border-2 border-transparent'
                  }`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-3xl">{pot.plantEmoji}</div>
                      <ConnIcon size={12} className="text-text-tertiary" />
                    </div>
                    <p className="text-sm font-semibold text-text-primary truncate">{pot.name}</p>
                    <p className="text-[10px] text-text-tertiary capitalize mb-3">{pot.plantName}</p>

                    <div className="mb-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-text-tertiary">Moisture</span>
                        <span className="text-[10px] font-semibold text-text-primary">
                          {Math.round(pot.moisture)}%
                        </span>
                      </div>
                      <ProgressBar
                        value={pot.moisture}
                        color={
                          pot.status === 'healthy'
                            ? 'bg-green-light'
                            : pot.status === 'needs_water'
                            ? 'bg-amber'
                            : 'bg-danger'
                        }
                        height="sm"
                      />
                    </div>

                    <Badge
                      size="sm"
                      variant={
                        pot.status === 'healthy'
                          ? 'success'
                          : pot.status === 'needs_water'
                          ? 'warning'
                          : 'danger'
                      }
                    >
                      {pot.status === 'healthy'
                        ? 'Healthy'
                        : pot.status === 'needs_water'
                        ? 'Water Soon'
                        : 'Critical'}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            );
          })}

          {/* Add New Pot */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: allPots.length * 0.06, duration: 0.25 }}
          >
            <Card
              padding="md"
              onClick={() => setShowModal(true)}
              className="h-full border-2 border-dashed border-text-tertiary/30 bg-transparent shadow-none"
            >
              <div className="flex flex-col items-center justify-center h-full min-h-[180px] gap-2">
                <div className="w-12 h-12 rounded-full bg-surface-elevated flex items-center justify-center">
                  <Plus size={22} className="text-text-secondary" />
                </div>
                <p className="text-sm font-semibold text-text-primary">Add Pot</p>
                <p className="text-[10px] text-text-tertiary text-center">Connect a new Verdant pot</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Coming Soon Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/40 z-20"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-2xl p-6 z-30"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-text-primary">Coming Soon</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-elevated"
                >
                  <X size={18} className="text-text-secondary" />
                </button>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                Multi-pot management is on the roadmap. In a full release, you'll be able to pair multiple
                Verdant pots and switch between them from this screen.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
