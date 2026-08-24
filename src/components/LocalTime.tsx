import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export default function LocalTime() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Karachi',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTime(formatter.format(now));
    };

    updateTime();
    // Update every second for real-time clock
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <span className="flex items-center gap-1.5 font-mono">
      <Clock size={12} /> Pakistan Time · {time} PKT
    </span>
  );
}
