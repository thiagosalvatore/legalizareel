import React from "react";
import { ease, mix, ramp, useTime } from "../../remotion/time";

const seeded = (seed: number) => {
  let state = (seed * 2654435761) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let r = Math.imul(state ^ (state >>> 15), 1 | state);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

export const Rays: React.FC<{ at: number; count?: number; radius?: number; length?: number; color?: string }> = ({
  at,
  count = 8,
  radius = 150,
  length = 60,
  color = "var(--teal)",
}) => {
  const t = useTime();
  const p = ramp(t, at, at + 0.4, ease.out);
  if (t < at || p >= 1) return null;
  return (
    <span className="rm-rays">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * 360 + 10;
        return (
          <span
            key={i}
            className="rm-ray"
            style={{
              background: color,
              width: length * (1 - p),
              transform: `rotate(${angle}deg) translateX(${mix(radius * 0.7, radius * 1.3, p)}px)`,
            }}
          />
        );
      })}
    </span>
  );
};

const CONFETTI_COLORS = ["var(--white)", "var(--mint)", "var(--mint-2)", "var(--teal-2)"];

export const Confetti: React.FC<{ at: number; count?: number; seed?: number; width: number; height: number }> = ({
  at,
  count = 70,
  seed = 7,
  width,
  height,
}) => {
  const t = useTime() - at;
  if (t < 0) return null;
  const rand = seeded(seed);
  return (
    <span className="rm-confetti">
      {Array.from({ length: count }, (_, i) => {
        const fromLeft = i % 2 === 0;
        const speed = mix(1500, 2400, rand());
        const angle = (mix(55, 80, rand()) * Math.PI) / 180;
        const vx = Math.cos(angle) * speed * (fromLeft ? 1 : -1);
        const vy = -Math.sin(angle) * speed;
        const drag = Math.exp(-t * 1.4);
        const x = (fromLeft ? 0 : width) + (vx * (1 - drag)) / 1.4;
        const y = height + (vy * (1 - drag)) / 1.4 + 900 * t * t * 0.5;
        const spin = mix(-720, 720, rand()) * t;
        const color = CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)];
        return <span key={i} className="rm-bit" style={{ left: x, top: y, background: color, transform: `rotate(${spin}deg)` }} />;
      })}
    </span>
  );
};

export const Shine: React.FC<{ at: number; duration?: number }> = ({ at, duration = 0.8 }) => {
  const t = useTime();
  const p = ramp(t, at, at + duration, ease.inOut);
  if (t < at || p >= 1) return null;
  return <span className="rm-shine" style={{ top: `${mix(-30, 110, p)}%` }} />;
};
