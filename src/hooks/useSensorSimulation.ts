import { useEffect, useRef } from 'react';
import { useSensorStore } from '../store/useSensorStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { useHistoryStore } from '../store/useHistoryStore';
import { clamp } from '../utils/formatters';

/**
 * Hook that simulates live sensor data updates.
 *
 * - Runs a setInterval (3 s normally, 1 s in demo mode).
 * - Moisture decreases gradually (sawtooth pattern).
 * - pH drifts randomly within 5.5-8.0.
 * - Water quality drifts randomly within 20-100.
 * - Triggers notifications for low moisture, pH alerts, and bacteria.
 * - Handles the watering cycle when isWatering is true.
 * - Slowly depletes the water reservoir.
 */
export function useSensorSimulation() {
  const tickCountRef = useRef(0);
  const wateringTicksRef = useRef(0);

  useEffect(() => {
    const getInterval = () => {
      const { demoMode } = useSensorStore.getState();
      return demoMode ? 1000 : 3000;
    };

    let intervalId: ReturnType<typeof setInterval>;

    const tick = () => {
      const sensor = useSensorStore.getState();
      const { addNotification } = useNotificationStore.getState();
      const { addEvent } = useHistoryStore.getState();
      const demo = sensor.demoMode;

      tickCountRef.current += 1;

      // --- Watering cycle ---
      if (sensor.isWatering) {
        wateringTicksRef.current += 1;
        const newMoisture = clamp(sensor.moisture + 5, 0, 100);
        sensor.setMoisture(newMoisture);

        if (wateringTicksRef.current >= 5) {
          useSensorStore.setState({ isWatering: false });
          wateringTicksRef.current = 0;
          addNotification({
            type: 'watering_complete',
            title: 'Watering Complete',
            message: `Watering finished. Moisture level is now ${Math.round(newMoisture)}%.`,
          });
          addEvent({
            type: 'watering',
            title: 'Watering Complete',
            description: `Automated watering cycle completed. Moisture restored to ${Math.round(newMoisture)}%.`,
            metadata: { finalMoisture: newMoisture },
          });
        }
        return; // skip other sensor drift during watering
      }

      // --- Moisture decay ---
      const moistureDecay = demo
        ? 0.5 + Math.random() * 0.5 // 0.5-1.0 in demo mode
        : 0.1 + Math.random() * 0.2; // 0.1-0.3 normally
      const newMoisture = clamp(sensor.moisture - moistureDecay, 0, 100);
      sensor.setMoisture(newMoisture);

      // Low moisture notification
      if (newMoisture < 20 && sensor.moisture >= 20) {
        addNotification({
          type: 'low_moisture',
          title: 'Low Moisture Alert',
          message: `Soil moisture has dropped to ${Math.round(newMoisture)}%. Your plant needs water soon!`,
        });
      }

      // --- pH drift ---
      const phDrift = (Math.random() - 0.5) * 0.04; // +/- 0.02
      const newPH = clamp(sensor.pH + phDrift, 5.5, 8.0);
      sensor.setPH(Math.round(newPH * 100) / 100);

      // pH alert — trigger when crossing out of the 5.5-8.0 safe zone boundaries
      if (
        (newPH <= 5.55 && sensor.pH > 5.55) ||
        (newPH >= 7.95 && sensor.pH < 7.95)
      ) {
        addNotification({
          type: 'ph_alert',
          title: 'pH Level Warning',
          message: `Soil pH is at ${newPH.toFixed(1)}, which is ${newPH < 6.0 ? 'below' : 'above'} the ideal range. Monitor closely.`,
        });
      }

      // --- Water quality drift ---
      const qualityDrift = (Math.random() - 0.5) * 1.0; // +/- 0.5
      const newQuality = clamp(sensor.waterQuality + qualityDrift, 20, 100);
      sensor.setWaterQuality(Math.round(newQuality * 10) / 10);

      // --- Bacteria detection ---
      const bacteriaThreshold = demo ? 20 : 120;
      if (
        !sensor.bacteriaDetected &&
        tickCountRef.current % bacteriaThreshold === 0 &&
        Math.random() < 0.5
      ) {
        sensor.setBacteriaDetected(true);
        addNotification({
          type: 'bacteria',
          title: 'Bacteria Detected',
          message:
            'Elevated bacteria levels detected in the water reservoir. Consider cleaning the reservoir.',
        });
      }

      // --- Water level depletion ---
      const newWaterLevel = clamp(sensor.waterLevel - 0.05, 0, 100);
      useSensorStore.setState({ waterLevel: Math.round(newWaterLevel * 100) / 100 });

      // Water reservoir low notification
      if (newWaterLevel < 15 && sensor.waterLevel >= 15) {
        addNotification({
          type: 'water_refill',
          title: 'Reservoir Running Low',
          message: `Water reservoir is at ${Math.round(newWaterLevel)}%. Please refill soon.`,
        });
      }
    };

    // Start with current interval
    intervalId = setInterval(tick, getInterval());

    // Watch for demoMode changes to adjust interval
    const unsubscribe = useSensorStore.subscribe((state, prevState) => {
      if (state.demoMode !== prevState.demoMode) {
        clearInterval(intervalId);
        intervalId = setInterval(tick, state.demoMode ? 1000 : 3000);
      }
    });

    return () => {
      clearInterval(intervalId);
      unsubscribe();
    };
  }, []);
}

export default useSensorSimulation;
