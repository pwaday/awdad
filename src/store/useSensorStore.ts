import { create } from 'zustand';

export interface SensorSnapshot {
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
}

interface SensorState extends SensorSnapshot {
  isWatering: boolean;
  demoMode: boolean;
  // A saved snapshot of the admin's own pot, captured before
  // entering an impersonation session so we can restore it after.
  savedSnapshot: SensorSnapshot | null;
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
  loadSnapshot: (snapshot: SensorSnapshot) => void;
  saveCurrentAsSnapshot: () => void;
  restoreSnapshot: () => void;
}

const DEFAULT_STATE: SensorSnapshot = {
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
};

export const useSensorStore = create<SensorState>((set, get) => ({
  ...DEFAULT_STATE,
  isWatering: false,
  demoMode: false,
  savedSnapshot: null,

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

  loadSnapshot: (snapshot) =>
    set({
      ...snapshot,
      isWatering: false,
    }),

  saveCurrentAsSnapshot: () => {
    const s = get();
    set({
      savedSnapshot: {
        moisture: s.moisture,
        pH: s.pH,
        waterQuality: s.waterQuality,
        bacteriaDetected: s.bacteriaDetected,
        isConnected: s.isConnected,
        connectionType: s.connectionType,
        lastWatered: s.lastWatered,
        waterLevel: s.waterLevel,
        plantName: s.plantName,
        plantType: s.plantType,
        potName: s.potName,
      },
    });
  },

  restoreSnapshot: () => {
    const snap = get().savedSnapshot;
    if (snap) {
      set({
        ...snap,
        isWatering: false,
        savedSnapshot: null,
      });
    }
  },
}));

export default useSensorStore;
