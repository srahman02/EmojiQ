'use client';

import { useEffect, useState } from 'react';

interface Props {
  roundEndTime: number;
  roundTime: number;
  onExpire?: () => void;
}

export default function Timer({ roundEndTime, roundTime, onExpire }: Props) {
  const [timeLeft, setTimeLeft] = useState(roundTime);

  useEffect(() => {
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((roundEndTime - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0) onExpire?.();
    };

    tick();
    const interval = setInterval(tick, 500);
    return () => clearInterval(interval);
  }, [roundEndTime, onExpire]);

  const pct = (timeLeft / roundTime) * 100;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dash = (pct / 100) * circumference;
  const color = timeLeft > roundTime * 0.5 ? '#6366f1' : timeLeft > roundTime * 0.25 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle cx="55" cy="55" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx="55" cy="55" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          transform="rotate(-90 55 55)"
          style={{ transition: 'stroke-dasharray 0.5s linear, stroke 0.5s' }}
        />
        <text x="55" y="62" textAnchor="middle" fontSize="26" fontWeight="700" fill={color}>
          {timeLeft}
        </text>
      </svg>
      <span className="text-xs text-gray-400 font-medium">seconds left</span>
    </div>
  );
}
