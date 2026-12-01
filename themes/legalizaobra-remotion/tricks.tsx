import React from "react";
import { ease, mix, ramp, springAt, useTime } from "../../remotion/time";

type Wrap = { className?: string; style?: React.CSSProperties; children?: React.ReactNode };
type Side = "down" | "up" | "left" | "right";

const SIDE: Record<Side, [number, number]> = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] };

const Moved: React.FC<Wrap & { transform: string; opacity?: number; filter?: string }> = ({
  className,
  style,
  children,
  transform,
  opacity = 1,
  filter,
}) => (
  <div className={className} style={{ ...style, transform, opacity, filter }}>
    {children}
  </div>
);

export const Settle: React.FC<Wrap & { at?: number; y?: number; scale?: number; rotation?: number }> = ({
  at = 0,
  y = 40,
  scale = 1,
  rotation = 0,
  ...rest
}) => {
  const p = ramp(useTime(), at, at + 0.7, ease.expoOut);
  return (
    <Moved {...rest} transform={`translateY(${mix(y, 0, p)}px) scale(${mix(scale, 1, p)}) rotate(${mix(rotation, 0, p)}deg)`} />
  );
};

export const SlideIn: React.FC<Wrap & { at: number; from?: Side; distance?: number; duration?: number }> = ({
  at,
  from = "down",
  distance = 40,
  duration = 0.45,
  ...rest
}) => {
  const t = useTime();
  const p = ramp(t, at, at + duration, ease.expoOut);
  const [dx, dy] = SIDE[from];
  const offset = (1 - p) * distance;
  return <Moved {...rest} opacity={ramp(t, at, at + duration * 0.6, ease.linear)} transform={`translate(${dx * offset}px, ${dy * offset}px)`} />;
};

export const Pop: React.FC<Wrap & { at: number; tilt?: number; from?: number; rest?: number }> = ({
  at,
  tilt = -12,
  from = 0.3,
  rest = 0,
  ...wrap
}) => {
  const t = useTime();
  const p = springAt(t, at, 11, 220);
  return (
    <Moved
      {...wrap}
      opacity={ramp(t, at, at + 0.12, ease.linear)}
      transform={`scale(${mix(from, 1, p)}) rotate(${mix(rest + tilt, rest, p)}deg)`}
    />
  );
};

export const CardIn: React.FC<Wrap & { at: number; from?: Side; distance?: number; tilt?: number }> = ({
  at,
  from = "right",
  distance = 260,
  tilt = 5,
  ...rest
}) => {
  const t = useTime();
  const p = springAt(t, at, 14, 160);
  const [dx, dy] = SIDE[from];
  const offset = (1 - p) * distance;
  return (
    <Moved
      {...rest}
      opacity={ramp(t, at, at + 0.15, ease.linear)}
      transform={`translate(${dx * offset}px, ${dy * offset}px) rotate(${(1 - p) * tilt * (dx || 1)}deg)`}
    />
  );
};

export const Leave: React.FC<Wrap & { at: number; variant?: "fade" | "fly" | "aside" | "drop" }> = ({ at, variant = "fade", ...rest }) => {
  const t = useTime();
  if (variant === "drop") {
    const p = ramp(t, at, at + 0.6, ease.in);
    return <Moved {...rest} opacity={1 - ramp(t, at + 0.35, at + 0.6, ease.linear)} transform={`translateY(${p * 520}px) rotate(${p * -18}deg)`} />;
  }
  if (variant === "fly") {
    const p = ramp(t, at, at + 0.5, ease.in);
    return <Moved {...rest} opacity={1 - ramp(t, at + 0.3, at + 0.5, ease.linear)} transform={`translate(${p * 700}px, ${p * -220}px) rotate(${p * 14}deg)`} />;
  }
  if (variant === "aside") {
    const p = ramp(t, at, at + 0.5, ease.expoOut);
    return <Moved {...rest} opacity={mix(1, 0.45, p)} transform={`translateX(${p * -30}px) scale(${mix(1, 0.94, p)})`} />;
  }
  return <Moved {...rest} opacity={1 - ramp(t, at, at + 0.25, ease.linear)} transform="none" />;
};

export const Slam: React.FC<Wrap & { at: number; scale?: number; tilt?: number }> = ({ at, scale = 1.6, tilt = -5, ...rest }) => {
  const t = useTime();
  const fall = ramp(t, at - 0.16, at, ease.in);
  const squash = t < at ? 0 : Math.sin(ramp(t, at, at + 0.22, ease.linear) * Math.PI);
  return (
    <Moved
      {...rest}
      opacity={ramp(t, at - 0.16, at - 0.08, ease.linear)}
      filter={t < at ? `blur(${(1 - fall) * 8}px)` : undefined}
      transform={`scale(${mix(scale, 1, fall) * (1 + squash * 0.06)}, ${mix(scale, 1, fall) * (1 - squash * 0.08)}) rotate(${mix(tilt, 0, fall)}deg)`}
    />
  );
};

export const Sticker: React.FC<Wrap & { at: number; rotation?: number }> = ({ at, rotation = -6, ...rest }) => {
  const t = useTime();
  const p = springAt(t, at - 0.12, 9, 260);
  const sway = t > at + 0.4 ? Math.sin((t - at) * 2.4) * 1.2 : 0;
  return (
    <Moved
      {...rest}
      opacity={ramp(t, at - 0.12, at - 0.04, ease.linear)}
      filter={t < at ? `blur(${(1 - ramp(t, at - 0.12, at, ease.in)) * 10}px)` : undefined}
      transform={`scale(${mix(2.6, 1, p)}) rotate(${mix(rotation - 30, rotation, p) + sway}deg)`}
    />
  );
};

export const Punch: React.FC<Wrap & { at: number; scale?: number }> = ({ at, scale = 1.12, ...rest }) => {
  const t = useTime();
  const bump = t < at ? 0 : Math.sin(ramp(t, at, at + 0.32, ease.out) * Math.PI);
  return <Moved {...rest} transform={`scale(${mix(1, scale, bump)})`} />;
};

export const Shake: React.FC<Wrap & { at: number; amp?: number; times?: number }> = ({ at, amp = 12, times = 3, ...rest }) => {
  const t = useTime();
  const p = ramp(t, at, at + 0.45, ease.linear);
  const x = p > 0 && p < 1 ? Math.sin(p * Math.PI * 2 * times) * amp * (1 - p) : 0;
  return <Moved {...rest} transform={`translateX(${x}px)`} />;
};

export const Hop: React.FC<Wrap & { at: number; height?: number }> = ({ at, height = 50, ...rest }) => {
  const t = useTime();
  const p = ramp(t, at, at + 0.42, ease.linear);
  const lift = p > 0 && p < 1 ? Math.sin(p * Math.PI) * height : 0;
  const squash = t > at + 0.42 ? Math.sin(ramp(t, at + 0.42, at + 0.6, ease.linear) * Math.PI) * 0.1 : 0;
  return <Moved {...rest} transform={`translateY(${-lift}px) scale(${1 + squash}, ${1 - squash})`} />;
};

export const Fly: React.FC<Wrap & { at: number; from: { x: number; y: number }; arc?: number; duration?: number; spin?: number }> = ({
  at,
  from,
  arc = 120,
  duration = 0.55,
  spin = 10,
  ...rest
}) => {
  const p = ramp(useTime(), at - duration, at, ease.inOut);
  const lift = Math.sin(p * Math.PI) * arc;
  return (
    <Moved
      {...rest}
      transform={`translate(${mix(from.x, 0, p)}px, ${mix(from.y, 0, p) - lift}px) rotate(${Math.sin(p * Math.PI) * spin}deg)`}
    />
  );
};

export const Focus: React.FC<Wrap & { at: number; until?: number }> = ({ at, until = Infinity, ...rest }) => {
  const t = useTime();
  const p = ramp(t, at, at + 0.35, ease.out) * (1 - ramp(t, until, until + 0.35, ease.out));
  return <Moved {...rest} opacity={mix(1, 0.35, p)} transform={`scale(${mix(1, 0.96, p)})`} />;
};

export type CameraMove = { at: number; x: number; y: number; scale: number; duration?: number };

export const cameraView = (t: number, moves: CameraMove[]) => {
  let view = { x: 0, y: 0, scale: 1 };
  for (const move of moves) {
    const p = ramp(t, move.at, move.at + (move.duration ?? 0.8), ease.expoInOut);
    view = { x: mix(view.x, move.x, p), y: mix(view.y, move.y, p), scale: mix(view.scale, move.scale, p) };
  }
  return `scale(${view.scale}) translate(${view.x}px, ${view.y}px)`;
};

export const Camera: React.FC<Wrap & { moves: CameraMove[] }> = ({ moves, style, ...rest }) => (
  <Moved {...rest} style={{ transformOrigin: "0 0", ...style }} transform={cameraView(useTime(), moves)} />
);
