import React from "react";
import { ease, mix, ramp, useTime } from "../../remotion/time";

type Mark = { at: number; children?: React.ReactNode; className?: string };

export const Highlight: React.FC<Mark & { color?: string; until?: number }> = ({
  at,
  color = "var(--mint-2)",
  until = Infinity,
  children,
  className,
}) => {
  const t = useTime();
  const grow = ramp(t, at, at + 0.35, ease.out);
  const fade = 1 - ramp(t, until, until + 0.3, ease.linear);
  return (
    <span className={`rm-mark ${className ?? ""}`}>
      <span className="rm-mark-ink" style={{ background: color, transform: `scaleX(${grow})`, opacity: fade }} />
      <span className="rm-mark-text">{children}</span>
    </span>
  );
};

export const Strike: React.FC<Mark & { color?: string; dim?: number }> = ({ at, color = "var(--teal)", dim = 0.45, children, className }) => {
  const t = useTime();
  const draw = ramp(t, at, at + 0.28, ease.out);
  return (
    <span className={`rm-strike ${className ?? ""}`}>
      <span style={{ opacity: mix(1, dim, ramp(t, at + 0.2, at + 0.5, ease.linear)) }}>{children}</span>
      <span className="rm-strike-line" style={{ background: color, transform: `scaleX(${draw})` }} />
    </span>
  );
};

export const Check: React.FC<{ at: number; size?: number; color?: string; className?: string }> = ({
  at,
  size = 64,
  color = "var(--teal)",
  className,
}) => {
  const t = useTime();
  const pop = ramp(t, at, at + 0.3, ease.backOut(2.4));
  const draw = ramp(t, at + 0.1, at + 0.38, ease.out);
  return (
    <span
      className={`rm-check ${className ?? ""}`}
      style={{ width: size, height: size, background: color, transform: `scale(${pop})`, opacity: Math.min(1, pop * 3) }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6}>
        <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      </svg>
    </span>
  );
};

export const Ring: React.FC<{ at: number; color?: string; spread?: number; radius?: number }> = ({
  at,
  color = "var(--teal)",
  spread = 34,
  radius = 24,
}) => {
  const t = useTime();
  const p = ramp(t, at, at + 0.6, ease.out);
  if (t < at || p >= 1) return null;
  return (
    <span
      className="rm-ring"
      style={{ inset: -p * spread, borderColor: color, borderRadius: radius + p * spread, opacity: 1 - p }}
    />
  );
};
