import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceArea,
  Tooltip,
} from 'recharts';
import TopBar from '../../components/layout/TopBar';
import MoistureGauge from '../../components/gauges/MoistureGauge';
import Card from '../../components/ui/Card';
import { useSensorStore } from '../../store/useSensorStore';
import { getSensorDataForRange } from '../../data/mockSensorData';
import { formatRelativeTime } from '../../utils/formatters';
import { MOISTURE_IDEAL_MIN, MOISTURE_IDEAL_MAX } from '../../utils/thresholds';
import { format } from 'date-fns';

const periods = [
  { key: '1d', label: '24h', days: 1 },
  { key: '7d', label: '7 Days', days: 7 },
  { key: '30d', label: '30 Days', days: 30 },
] as const;

export default function MoistureDetailScreen() {
  const navigate = useNavigate();
  const { moisture, lastWatered } = useSensorStore();
  const [selectedPeriod, setSelectedPeriod] = useState<'1d' | '7d' | '30d'>('7d');

  const periodConfig = periods.find((p) => p.key === selectedPeriod)!;

  const chartData = useMemo(() => {
    const raw = getSensorDataForRange(periodConfig.days);
    return raw.map((d) => ({
      time: d.timestamp,
      moisture: d.moisture,
      label:
        periodConfig.days <= 1
          ? format(new Date(d.timestamp), 'HH:mm')
          : format(new Date(d.timestamp), 'MMM d'),
    }));
  }, [periodConfig.days]);

  const stats = useMemo(() => {
    const values = chartData.map((d) => d.moisture);
    return {
      avg: values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0,
      min: values.length ? Math.round(Math.min(...values)) : 0,
      max: values.length ? Math.round(Math.max(...values)) : 0,
    };
  }, [chartData]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Moisture Level" showBack onBack={() => navigate('/dashboard')} />

      {/* Gauge */}
      <div className="flex justify-center py-4">
        <MoistureGauge value={moisture} size="lg" />
      </div>

      {/* Current reading */}
      <div className="text-center mb-4">
        <p className="text-sm text-text-secondary">
          Current reading as of{' '}
          <span className="font-medium text-text-primary">just now</span>
        </p>
        {lastWatered && (
          <p className="text-xs text-text-tertiary mt-1">
            Last watered {formatRelativeTime(lastWatered)}
          </p>
        )}
      </div>

      {/* Period selector */}
      <div className="flex gap-2 px-4 mb-4">
        {periods.map((period) => (
          <button
            key={period.key}
            onClick={() => setSelectedPeriod(period.key)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedPeriod === period.key
                ? 'bg-green-primary text-white'
                : 'bg-surface-elevated text-text-secondary'
            }`}
          >
            {period.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="px-4 mb-4">
        <Card padding="sm">
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0EA" />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    fontSize: 12,
                  }}
                  formatter={(value) => [`${value}%`, 'Moisture']}
                />
                {/* Ideal range band */}
                <ReferenceArea
                  y1={MOISTURE_IDEAL_MIN}
                  y2={MOISTURE_IDEAL_MAX}
                  fill="#52B788"
                  fillOpacity={0.1}
                  strokeOpacity={0}
                />
                <Line
                  type="monotone"
                  dataKey="moisture"
                  stroke="#2D6A4F"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#2D6A4F' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 mt-2 px-1">
            <div className="w-3 h-3 rounded-sm bg-green-light/20 border border-green-light/30" />
            <span className="text-[10px] text-text-tertiary">Ideal range (40-70%)</span>
          </div>
        </Card>
      </div>

      {/* Stats row */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Average', value: `${stats.avg}%` },
            { label: 'Min', value: `${stats.min}%` },
            { label: 'Max', value: `${stats.max}%` },
          ].map((stat) => (
            <Card key={stat.label} padding="sm">
              <p className="text-xs text-text-secondary mb-1">{stat.label}</p>
              <p className="text-lg font-bold text-text-primary">{stat.value}</p>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
