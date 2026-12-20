"use client";

import { useEffect, useState } from "react";
import { ClockIcon } from "./icons";

interface CountdownTimerProps {
  initialSeconds: number;
  label: string;
  hoursLabel: string;
  minutesLabel: string;
  secondsLabel: string;
  quotaLabel: string;
  quotaTotal: number;
  quotaRemaining: number;
}

function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}

export function CountdownTimer({
  initialSeconds,
  label,
  hoursLabel,
  minutesLabel,
  secondsLabel,
  quotaLabel,
  quotaTotal,
  quotaRemaining,
}: CountdownTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : initialSeconds));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [initialSeconds]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const claimedPercent = Math.min(
    100,
    Math.round(((quotaTotal - quotaRemaining) / quotaTotal) * 100)
  );

  const progressWidthClass =
    claimedPercent >= 90
      ? "w-11/12"
      : claimedPercent >= 80
        ? "w-5/6"
        : claimedPercent >= 65
          ? "w-3/4"
          : "w-2/3";

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <ClockIcon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </div>
          <div
            aria-live="off"
            className="mt-3 flex items-center gap-2.5 tabular-nums"
          >
            <TimeUnit value={padTwo(hours)} unit={hoursLabel} />
            <span className="text-xl font-bold text-muted-foreground">:</span>
            <TimeUnit value={padTwo(minutes)} unit={minutesLabel} />
            <span className="text-xl font-bold text-muted-foreground">:</span>
            <TimeUnit value={padTwo(seconds)} unit={secondsLabel} />
          </div>
        </div>

        <div className="w-full max-w-xs space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">
              {quotaLabel}
            </span>
            <span className="font-bold text-foreground tabular-nums">
              {claimedPercent}% ({quotaRemaining} unit tersisa)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={claimedPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={quotaLabel}
            className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
          >
            <div
              className={`h-full rounded-full bg-primary ${progressWidthClass}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimeUnit({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="flex min-w-15 flex-col items-center rounded-xl border border-border bg-surface-subtle px-3 py-2">
      <span className="text-2xl font-bold leading-none text-foreground">
        {value}
      </span>
      <span className="mt-1 text-xs font-medium text-muted-foreground">
        {unit}
      </span>
    </div>
  );
}
