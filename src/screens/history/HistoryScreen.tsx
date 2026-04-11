import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, AlertTriangle, Wifi, Activity, Inbox } from 'lucide-react';
import { isToday, isYesterday, format } from 'date-fns';
import TopBar from '../../components/layout/TopBar';
import Card from '../../components/ui/Card';
import { useHistoryStore, type HistoryEvent } from '../../store/useHistoryStore';
import { mockHistoryEvents } from '../../data/mockHistory';
import { formatTime } from '../../utils/formatters';

type FilterType = 'all' | 'watering' | 'alert' | 'system';

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Watering', value: 'watering' },
  { label: 'Alerts', value: 'alert' },
  { label: 'System', value: 'system' },
];

const eventIcons = {
  watering: Droplets,
  alert: AlertTriangle,
  system: Wifi,
  sensor: Activity,
} as const;

const eventColors = {
  watering: 'text-teal',
  alert: 'text-amber',
  system: 'text-text-tertiary',
  sensor: 'text-green-light',
} as const;

const eventBgColors = {
  watering: 'bg-teal-light/30',
  alert: 'bg-amber-light/40',
  system: 'bg-surface-elevated',
  sensor: 'bg-green-bg',
} as const;

const eventBorderColors = {
  watering: 'border-l-teal',
  alert: 'border-l-amber',
  system: 'border-l-text-tertiary',
  sensor: 'border-l-green-light',
} as const;

function groupByDay(events: HistoryEvent[]): Map<string, HistoryEvent[]> {
  const groups = new Map<string, HistoryEvent[]>();
  for (const event of events) {
    let key: string;
    if (isToday(event.timestamp)) key = 'Today';
    else if (isYesterday(event.timestamp)) key = 'Yesterday';
    else key = format(event.timestamp, 'MMM d, yyyy');

    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(event);
  }
  return groups;
}

export default function HistoryScreen() {
  const storeEvents = useHistoryStore((s) => s.events);
  const [filter, setFilter] = useState<FilterType>('all');

  // Seed mock history if empty
  useEffect(() => {
    const { events, addEvent } = useHistoryStore.getState();
    if (events.length === 0) {
      [...mockHistoryEvents].reverse().forEach((e) => {
        addEvent({
          type: e.type,
          title: e.title,
          description: e.description,
          metadata: e.metadata,
        });
      });
    }
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return storeEvents;
    return storeEvents.filter((e) => e.type === filter);
  }, [storeEvents, filter]);

  const grouped = useMemo(() => groupByDay(filtered), [filtered]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <TopBar title="Activity History" />

      {/* Filter tabs */}
      <div className="px-4 pb-3 sticky top-0 bg-bg z-10">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 h-8 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === f.value
                  ? 'bg-green-primary text-white'
                  : 'bg-surface-elevated text-text-secondary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="px-4 pb-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-text-tertiary">
            <Inbox size={40} className="mb-3" />
            <p className="text-sm font-medium">No events found</p>
            <p className="text-xs mt-1">Try a different filter</p>
          </div>
        ) : (
          Array.from(grouped.entries()).map(([dayLabel, events]) => (
            <div key={dayLabel} className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2 px-1">
                {dayLabel}
              </p>
              <div className="flex flex-col gap-2">
                {events.map((event) => {
                  const Icon = eventIcons[event.type];
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card padding="sm" className={`border-l-[3px] ${eventBorderColors[event.type]}`}>
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                              eventBgColors[event.type]
                            } ${eventColors[event.type]}`}
                          >
                            <Icon size={16} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-semibold text-text-primary">{event.title}</p>
                              <span className="text-[10px] text-text-tertiary flex-shrink-0 mt-0.5">
                                {formatTime(event.timestamp)}
                              </span>
                            </div>
                            <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">
                              {event.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
