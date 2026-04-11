import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, Check, ShieldCheck, Info } from 'lucide-react';
import TopBar from '../../components/layout/TopBar';
import WaterQualityMeter from '../../components/gauges/WaterQualityMeter';
import PHIndicator from '../../components/gauges/PHIndicator';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { useSensorStore } from '../../store/useSensorStore';
import { formatPH } from '../../utils/formatters';
import { getPHStatus, getQualityStatus } from '../../utils/thresholds';

function getRecommendation(qualityStatus: string, phStatus: string, bacteriaDetected: boolean): string {
  if (bacteriaDetected) {
    return 'Bacteria has been detected in your reservoir. We recommend cleaning the reservoir and replacing the water to maintain healthy plant conditions.';
  }
  if (qualityStatus === 'poor') {
    return 'Water quality is below ideal levels. Consider replacing the reservoir water with fresh filtered water for better plant health.';
  }
  if (phStatus === 'critical') {
    return 'pH levels are outside the safe range. Consider using pH-adjusted water or adding appropriate soil amendments.';
  }
  if (phStatus === 'warning') {
    return 'pH is slightly outside the ideal range. Monitor closely and consider adjusting if it continues to drift.';
  }
  if (qualityStatus === 'fair') {
    return 'Water quality is acceptable but could be improved. Refreshing the reservoir water periodically will help maintain optimal conditions.';
  }
  return 'Water conditions look great! Your plant is receiving clean, well-balanced water. Keep up the good care routine.';
}

export default function WaterQualityDetailScreen() {
  const navigate = useNavigate();
  const { waterQuality, pH, bacteriaDetected } = useSensorStore();

  const phStatus = getPHStatus(pH);
  const qualityStatus = getQualityStatus(waterQuality);
  const recommendation = getRecommendation(qualityStatus, phStatus, bacteriaDetected);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Water Quality" showBack onBack={() => navigate('/dashboard')} />

      <div className="px-4 pt-2 pb-4 flex flex-col gap-4">
        {/* Overall Score */}
        <Card padding="lg">
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm text-text-secondary font-medium">Overall Quality Score</p>
            <WaterQualityMeter value={waterQuality} />
            <Badge
              variant={
                qualityStatus === 'excellent' || qualityStatus === 'good'
                  ? 'success'
                  : qualityStatus === 'fair'
                  ? 'warning'
                  : 'danger'
              }
            >
              {qualityStatus.charAt(0).toUpperCase() + qualityStatus.slice(1)}
            </Badge>
          </div>
        </Card>

        {/* pH Section */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-text-primary">pH Level</h3>
            <Badge
              variant={phStatus === 'ideal' ? 'success' : phStatus === 'warning' ? 'warning' : 'danger'}
              size="sm"
            >
              {phStatus === 'ideal' ? 'Ideal' : phStatus === 'warning' ? 'Warning' : 'Critical'}
            </Badge>
          </div>
          <PHIndicator value={pH} />
          <p className="text-xs text-text-secondary mt-3">
            Current pH is <span className="font-semibold text-text-primary">{formatPH(pH)}</span>.
            {phStatus === 'ideal'
              ? ' This is within the ideal range of 6.0-7.5 for most houseplants.'
              : phStatus === 'warning'
              ? ' This is slightly outside the ideal range. Monitor for changes.'
              : ' This is critically outside the safe range. Action recommended.'}
          </p>
        </Card>

        {/* Bacteria Section */}
        <Card>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-text-primary">Bacteria Detection</h3>
            <Badge
              variant={bacteriaDetected ? 'danger' : 'success'}
            >
              <span className="flex items-center gap-1">
                {bacteriaDetected ? (
                  <>
                    <AlertTriangle size={12} />
                    Detected
                  </>
                ) : (
                  <>
                    <Check size={12} />
                    Not Detected
                  </>
                )}
              </span>
            </Badge>
          </div>
          <p className="text-xs text-text-secondary">
            {bacteriaDetected
              ? 'Elevated bacteria levels have been detected in your water reservoir. Clean and refill the reservoir as soon as possible.'
              : 'No harmful bacteria detected in the reservoir. Water is clean and safe for your plant.'}
          </p>
        </Card>

        {/* Recommendation */}
        <Card className={bacteriaDetected ? 'border border-danger/20' : 'border border-green-light/20'}>
          <div className="flex items-start gap-3">
            <div className={`mt-0.5 flex-shrink-0 ${bacteriaDetected ? 'text-danger' : 'text-green-primary'}`}>
              {bacteriaDetected ? <AlertTriangle size={18} /> : <ShieldCheck size={18} />}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-1">Recommendation</h3>
              <p className="text-xs text-text-secondary leading-relaxed">{recommendation}</p>
            </div>
          </div>
        </Card>

        {/* Last tested */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-text-tertiary">
          <Info size={12} />
          <span>Sensors update in real time</span>
        </div>
      </div>
    </motion.div>
  );
}
