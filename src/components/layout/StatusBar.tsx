import { useEffect, useState } from 'react';
import { Wifi, Signal, BatteryFull } from 'lucide-react';

interface StatusBarProps {
  dark?: boolean;
}

export default function StatusBar({ dark = false }: StatusBarProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const now = new Date();
    const msUntilNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    const timeout = setTimeout(() => {
      setTime(new Date());
      const interval = setInterval(() => setTime(new Date()), 60_000);
      return () => clearInterval(interval);
    }, msUntilNextMinute);

    return () => clearTimeout(timeout);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });

  const textColor = dark ? 'text-white' : 'text-text-primary';

  return (
    <div
      className={`h-[44px] flex items-end justify-between px-6 pb-1 ${textColor}`}
    >
      <span className="text-sm font-semibold w-16">{formattedTime}</span>
      <div className="flex-1" />
      <div className="flex items-center gap-1.5">
        <Signal size={14} strokeWidth={2.5} />
        <Wifi size={15} strokeWidth={2.5} />
        <BatteryFull size={18} strokeWidth={2.5} />
      </div>
    </div>
  );
}
