import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type Ease = (t: number) => number;

export const ease = {
  linear: Easing.linear,
  out: Easing.out(Easing.cubic),
  in: Easing.in(Easing.cubic),
  inOut: Easing.inOut(Easing.cubic),
  outQuint: Easing.out(Easing.poly(5)),
  inQuint: Easing.in(Easing.poly(5)),
  expoOut: Easing.bezier(0.16, 1, 0.3, 1),
  expoInOut: Easing.bezier(0.87, 0, 0.13, 1),
  backOut: (overshoot = 1.7): Ease => Easing.out(Easing.back(overshoot)),
};

export const useTime = () => useCurrentFrame() / useVideoConfig().fps;

export const ramp = (t: number, a: number, b: number, easing: Ease = ease.inOut) => {
  if (![t, a, b].every(Number.isFinite)) return t >= a ? 1 : 0;
  return interpolate(t, [a, Math.max(b, a + 1e-6)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

export const springAt = (t: number, at: number, damping = 12, stiffness = 170) =>
  t < at ? 0 : spring({ frame: (t - at) * 60, fps: 60, config: { damping, stiffness } });

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
