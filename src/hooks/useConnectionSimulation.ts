import { useCallback } from 'react';
import { useSensorStore } from '../store/useSensorStore';
import { useHistoryStore } from '../store/useHistoryStore';

/**
 * Hook that provides a simulated connection function.
 *
 * `simulateConnection` accepts a connection type ('wifi' | 'bluetooth'),
 * simulates a 2-second delay, then marks the sensor store as connected
 * and adds a history event.
 */
export function useConnectionSimulation() {
  const simulateConnection = useCallback(
    (type: 'wifi' | 'bluetooth'): Promise<void> => {
      return new Promise((resolve) => {
        // Optionally mark as disconnected while "connecting"
        const { setConnected } = useSensorStore.getState();
        setConnected(false);

        setTimeout(() => {
          setConnected(true, type);

          const label = type === 'wifi' ? 'WiFi' : 'Bluetooth';
          const { addEvent } = useHistoryStore.getState();
          addEvent({
            type: 'system',
            title: `Connected via ${label}`,
            description: `${label} connection established successfully. Sensors are now reporting data.`,
            metadata: { connectionType: type },
          });

          resolve();
        }, 2000);
      });
    },
    [],
  );

  return { simulateConnection };
}

export default useConnectionSimulation;
