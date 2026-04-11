import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import { useSensorStore } from '../../store/useSensorStore';
import { plantCatalog } from '../../data/mockPlants';

export default function PlantProfileScreen() {
  const navigate = useNavigate();
  const { plantType, plantName, setPlantInfo } = useSensorStore();

  const handleSelect = (id: string, name: string) => {
    setPlantInfo(plantName, id);
    void name;
    setTimeout(() => navigate('/settings'), 250);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Plant Type" showBack onBack={() => navigate('/settings')} />

      <div className="px-4 pb-4">
        <p className="text-xs text-text-secondary mb-3">
          Choose your plant type so Verdant can optimize sensor readings and watering recommendations.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {plantCatalog.map((plant, i) => {
            const isSelected = plant.id === plantType;
            return (
              <motion.div
                key={plant.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.25 }}
              >
                <Card
                  padding="md"
                  onClick={() => handleSelect(plant.id, plant.name)}
                  className={`relative h-full ${
                    isSelected ? 'border-2 border-green-primary bg-green-bg/30' : 'border-2 border-transparent'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-primary flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                  )}
                  <div className="flex flex-col items-center text-center">
                    <div className="text-4xl mb-2">{plant.emoji}</div>
                    <p className="text-sm font-semibold text-text-primary mb-1">{plant.name}</p>
                    <p className="text-[10px] text-text-tertiary mb-2">
                      {plant.idealMoisture.min}-{plant.idealMoisture.max}% moisture
                    </p>
                    <p className="text-[10px] text-text-secondary leading-relaxed">
                      {plant.wateringFrequency}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
