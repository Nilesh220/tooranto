"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number): Parts | null {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Compact live countdown to launch, in mono. Renders placeholders on the server. */
export default function Countdown({ launchDate }: { launchDate: string | null }) {
  const target = launchDate ? new Date(launchDate).getTime() : NaN;
  const [parts, setParts] = useState<Parts | null | undefined>(undefined);

  useEffect(() => {
    if (Number.isNaN(target)) {
      setParts(null);
      return;
    }
    const tick = () => setParts(partsUntil(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (parts === null) {
    return (
      <p className="countdown">
        <span className="live-dot" aria-hidden="true" /> <span className="mono-label">Launching soon in Patna</span>
      </p>
    );
  }

  const cells: [string, string][] = [
    ["D", parts ? String(parts.days) : "--"],
    ["H", parts ? pad(parts.hours) : "--"],
    ["M", parts ? pad(parts.minutes) : "--"],
    ["S", parts ? pad(parts.seconds) : "--"],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until Tooranto launches in Patna">
      <span className="live-dot" aria-hidden="true" />
      <span className="mono-label">Launch in</span>
      {cells.map(([label, value]) => (
        <span className="countdown-cell" key={label}>
          <span className="countdown-value" key={value}>
            {value}
          </span>
          <span className="countdown-unit">{label}</span>
        </span>
      ))}
    </div>
  );
}
