import React from "react";
import { ease, mix, ramp, useTime } from "../../remotion/time";

export type Click = { at: number; x: number; y: number };

const TRAVEL = 0.5;
const RIPPLE = 0.45;

export const Cursor: React.FC<{ clicks: Click[]; from?: { x: number; y: number }; leaveAt?: number }> = ({
  clicks,
  from = { x: 160, y: 220 },
  leaveAt,
}) => {
  const t = useTime();
  const first = clicks[0];
  let x = first.x + from.x;
  let y = first.y + from.y;
  let previous = { x, y };
  for (const click of clicks) {
    const p = ramp(t, click.at - TRAVEL, click.at - 0.05, ease.inOut);
    x = mix(previous.x, click.x, p);
    y = mix(previous.y, click.y, p);
    previous = { x: click.x, y: click.y };
  }
  const away = leaveAt === undefined ? 0 : ramp(t, leaveAt, leaveAt + 0.5, ease.in);
  x += away * 260;
  y += away * 200;
  const appear = ramp(t, first.at - TRAVEL - 0.25, first.at - TRAVEL, ease.linear) * (1 - away);
  const pressing = clicks.some((click) => t >= click.at - 0.05 && t < click.at + 0.12);
  return (
    <>
      {clicks.map((click) => {
        const p = ramp(t, click.at, click.at + RIPPLE, ease.out);
        if (t < click.at || p >= 1) return null;
        return <span key={click.at} className="rm-ripple" style={{ left: click.x, top: click.y, transform: `translate(-50%, -50%) scale(${mix(0.2, 1, p)})`, opacity: 1 - p }} />;
      })}
      <svg className="rm-cursor" viewBox="0 0 32 32" style={{ left: x, top: y, opacity: appear, transform: `scale(${pressing ? 0.85 : 1})` }}>
        <path d="M5 3l20 11.5-8.6 2.1 4.9 9.3-3.9 2-4.9-9.3L6.5 25z" fill="var(--ink)" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </>
  );
};

export const Press: React.FC<{ at: number; className?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({
  at,
  className,
  style,
  children,
}) => {
  const t = useTime();
  const dip = t >= at - 0.05 ? Math.sin(ramp(t, at - 0.05, at + 0.25, ease.out) * Math.PI) : 0;
  return (
    <div className={className} style={{ ...style, transform: `scale(${1 - dip * 0.08})` }}>
      {children}
    </div>
  );
};
