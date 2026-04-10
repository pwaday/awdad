import { create } from 'zustand';

interface SensorState {
  moisture: number;
  pH: number;
  waterQuality: number;
  bacteriaDetected: boolean;
  isConnected: boolean;
  connectionType: 'wifi' | 'bluetooth' | null;
  lastWatered: Date | null;
  waterLevel: number;
  plantName: string;
  plantType: string;
  potName: string;
  isWatering: boolean;
  demoMode: boolean;
  // Actions
  setMoisture: (v: number) => void;
  setPH: (v: number) => void;
  setWaterQuality: (v: number) => void;
  setBacteriaDetected: (v: boolean) => void;
  setConnected: (connected: boolean, type?: 'wifi' | 'bluetooth') => void;
  waterNow: (amount: number) => void;
  setPlantInfo: (name: string, type: string) => void;
  setPotName: (name: string) => void;
  toggleDemoMode: () => void;
}

export const useSensorStore = create<SensorState>((set) => ({
  moisture: 65,
  pH: 6.8,
  waterQuality: 82,
  bacteriaDetected: false,
  isConnected: true,
  connectionType: 'wifi',
  lastWatered: null,
  waterLevel: 70,
  plantName: 'My Fern',
  plantType: 'fern',
  potName: 'Living Room Pot',
  isWatering: false,
  demoMode: false,

  setMoisture: (v) => set({ moisture: v }),
  setPH: (v) => set({ pH: v }),
  setWaterQuality: (v) => set({ waterQuality: v }),
  setBacteriaDetected: (v) => set({ bacteriaDetected: v }),
  setConnected: (connected, type) =>
    set({
      isConnected: connected,
      connectionType: connected ? (type ?? null) : null,
    }),
  waterNow: (_amount) =>
    set({
      isWatering: true,
      lastWatered: new Date(),
    }),
  setPlantInfo: (name, type) => set({ plantName: name, plantType: type }),
  setPotName: (name) => set({ potName: name }),
  toggleDemoMode: () => set((state) => ({ demoMode: !state.demoMode })),
}));

export default useSensorStore;
