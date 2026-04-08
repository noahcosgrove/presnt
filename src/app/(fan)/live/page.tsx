"use client";

import { useState, useEffect } from "react";

const RING_RADIUS = 80;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const SHOW_DURATION_SECONDS = 90 * 60; // 90 minutes

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function LivePage() {
  const [elapsed, setElapsed] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setElapsed((e) => Math.min(e + 1, SHOW_DURATION_SECONDS));
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  const progress = elapsed / SHOW_DURATION_SECONDS;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  const pointsEarned = Math.floor((elapsed / 60) * 5); // 5 pts/min
  const pctPhoneFree = Math.round(progress * 100);

  return (
    <div className="flex flex-col min-h-full bg-presnt-bg">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-14 pb-4">
        <div>
          <p className="text-presnt-muted text-xs tracking-widest uppercase font-medium">
            Now Playing
          </p>
          <h1 className="font-heading text-3xl tracking-wider text-presnt-text leading-none mt-0.5">
            The Midnight
          </h1>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-presnt-accent/10 border border-presnt-accent/30">
          <span
            className={`w-2 h-2 rounded-full ${active ? "bg-presnt-accent animate-pulse" : "bg-presnt-muted"}`}
          />
          <span className="text-presnt-accent text-xs font-heading tracking-widest">
            {active ? "LIVE" : "PAUSED"}
          </span>
        </div>
      </header>

      {/* Venue info */}
      <div className="px-5 mb-8">
        <p className="text-presnt-muted text-sm font-medium">
          Brooklyn Steel · Tonight, 8:00 PM
        </p>
      </div>

      {/* Earning Ring */}
      <div className="flex flex-col items-center flex-1 px-5">
        <div className="relative">
          <svg
            width="260"
            height="260"
            viewBox="0 0 200 200"
            className="-rotate-90"
          >
            {/* Outer glow ring */}
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="#e8a020"
              strokeWidth="1"
              strokeOpacity="0.08"
            />
            {/* Track ring */}
            <circle
              cx="100"
              cy="100"
              r={RING_RADIUS}
              fill="none"
              stroke="#2a2a2a"
              strokeWidth="10"
            />
            {/* Progress ring */}
            <circle
              cx="100"
              cy="100"
              r={RING_RADIUS}
              fill="none"
              stroke="#e8a020"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-presnt-muted text-[10px] tracking-widest uppercase font-medium mb-1">
              Phone-Free
            </p>
            <p className="font-heading text-5xl text-presnt-text tracking-wider leading-none">
              {formatTime(elapsed)}
            </p>
            <p className="text-presnt-accent font-heading text-2xl tracking-wider mt-1">
              +{pointsEarned}
            </p>
            <p className="text-presnt-muted text-[10px] tracking-widest uppercase font-medium">
              points
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-3 w-full mt-6 mb-8">
          <div className="flex-1 rounded-xl bg-presnt-card border border-presnt-border p-3 text-center">
            <p className="font-heading text-2xl text-presnt-accent tracking-wider">
              {pctPhoneFree}%
            </p>
            <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium mt-0.5">
              Phone-Free
            </p>
          </div>
          <div className="flex-1 rounded-xl bg-presnt-card border border-presnt-border p-3 text-center">
            <p className="font-heading text-2xl text-presnt-accent tracking-wider">
              5x
            </p>
            <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium mt-0.5">
              Pts/Min
            </p>
          </div>
          <div className="flex-1 rounded-xl bg-presnt-card border border-presnt-border p-3 text-center">
            <p className="font-heading text-2xl text-presnt-accent tracking-wider">
              #4
            </p>
            <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium mt-0.5">
              Fan Rank
            </p>
          </div>
        </div>

        {/* Start/Pause button */}
        <button
          onClick={() => setActive((a) => !a)}
          className={`w-full max-w-xs py-4 rounded-2xl font-heading text-xl tracking-widest transition-all ${
            active
              ? "bg-presnt-card border border-presnt-border text-presnt-muted"
              : "bg-presnt-accent text-presnt-bg"
          }`}
        >
          {active ? "PAUSE TRACKING" : "START EARNING"}
        </button>

        {active && (
          <p className="text-presnt-muted text-xs text-center mt-3 font-medium">
            Keep your phone face-down to maximize points
          </p>
        )}

        {/* Rewards unlock preview */}
        <div className="w-full mt-6 rounded-2xl bg-presnt-card border border-presnt-border p-4">
          <p className="text-presnt-muted text-[10px] uppercase tracking-widest font-medium mb-3">
            Unlock at this show
          </p>
          <div className="flex flex-col gap-2">
            {[
              { label: "Free Drink", pts: 100, unlocked: pointsEarned >= 100 },
              {
                label: "Exclusive Merch",
                pts: 250,
                unlocked: pointsEarned >= 250,
              },
              {
                label: "Backstage Pass",
                pts: 500,
                unlocked: pointsEarned >= 500,
              },
            ].map((reward) => (
              <div
                key={reward.label}
                className={`flex items-center justify-between ${
                  reward.unlocked ? "opacity-100" : "opacity-40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      reward.unlocked
                        ? "bg-presnt-accent"
                        : "bg-presnt-border"
                    }`}
                  >
                    {reward.unlocked && (
                      <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="#080808"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="text-presnt-text text-xs font-medium">
                    {reward.label}
                  </span>
                </div>
                <span className="text-presnt-accent text-xs font-heading tracking-widest">
                  {reward.pts} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
