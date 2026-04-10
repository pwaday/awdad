import { create } from 'zustand';

export interface HistoryEvent {
  id: string;
  type: 'watering' | 'alert' | 'system' | 'sensor';
  title: string;
  description: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

interface HistoryState {
  events: HistoryEvent[];
  addEvent: (event: Omit<HistoryEvent, 'id' | 'timestamp'>) => void;
  getFilteredEvents: (type: HistoryEvent['type']) => HistoryEvent[];
}

let historyIdCounter = 0;

function generateId(): string {
  historyIdCounter += 1;
  return `event-${Date.now()}-${historyIdCounter}`;
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  events: [],

  addEvent: (event) =>
    set((state) => {
      const newEvent: HistoryEvent = {
        ...event,
        id: generateId(),
        timestamp: new Date(),
      };
      const events = [newEvent, ...state.events].sort(
        (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
      );
      return { events };
    }),

  getFilteredEvents: (type) => {
    return get().events.filter((e) => e.type === type);
  },
}));

export default useHistoryStore;
