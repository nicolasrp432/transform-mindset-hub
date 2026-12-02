"use client";

import { useEffect, useState } from "react";
import s from "./landing.module.css";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Cuenta atrás real hasta el cierre del mes en curso (23:59:59).
 * Nunca se reinicia por usuario ni se queda bloqueada en "oferta cerrada".
 */
function getTimeUntilMonthEnd(): TimeLeft {
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0, 0);
  const total = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

function useTimeLeft() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  useEffect(() => {
    const update = () => setTimeLeft(getTimeUntilMonthEnd());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return timeLeft;
}

interface Props {
  variant?: "compact" | "tiles";
  tone?: "light" | "dark";
}

export default function BlackFridayCountdown({ variant = "tiles", tone = "light" }: Props) {
  const t = useTimeLeft();
  const dark = tone === "dark";

  if (variant === "compact") {
    return (
      <span
        className={`inline-flex items-center gap-2 text-[13px] font-medium tabular-nums ${
          dark ? "text-white" : "text-[#0E1311]"
        }`}
      >
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B65F3A] opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#B65F3A]" />
        </span>
        {t === null
          ? "Edición Especial · −44%"
          : `Edición del mes · ${t.days > 0 ? `${t.days}d ` : ""}${pad(t.hours)}:${pad(t.minutes)}:${pad(t.seconds)}`}
      </span>
    );
  }

  const units = [
    { value: t ? pad(t.days) : "--", label: "días" },
    { value: t ? pad(t.hours) : "--", label: "horas" },
    { value: t ? pad(t.minutes) : "--", label: "min" },
    { value: t ? pad(t.seconds) : "--", label: "seg" },
  ];

  return (
    <div role="timer" aria-label="Tiempo restante de la edición especial" className="flex items-end gap-1.5 sm:gap-2.5">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-end gap-1.5 sm:gap-2.5">
          <div className="text-center">
            <div
              className={`${s.num} min-w-[2.1ch] text-[40px] sm:text-[52px] ${
                dark ? "text-white" : "text-[#0E1311]"
              }`}
            >
              {u.value}
            </div>
            <div
              className={`mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-white/60" : "text-[#5C6560]"
              }`}
            >
              {u.label}
            </div>
          </div>
          {i < units.length - 1 && (
            <span
              aria-hidden="true"
              className={`${s.num} pb-6 text-[28px] sm:text-[36px] ${dark ? "text-white/30" : "text-[#0E1311]/25"}`}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
