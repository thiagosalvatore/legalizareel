import { useVideoConfig } from "remotion";
import { useScene } from "../../remotion/reel";
import { ease, mix, ramp, useTime } from "../../remotion/time";

export type Camera = { x: number; scale: number; blur: number; smear: number; chrome: number };

const ZOOM_IN_FROM = 1.3;
const ZOOM_OUT_TO = 1.6;
const ZOOM_BLUR = 14;
const WHIP_SMEAR = 60;

const arriving = (kind: string, t: number, len: number, width: number): Partial<Camera> => {
  if (kind === "push") return { x: mix(width, 0, ramp(t, 0, len, ease.expoInOut)) };
  if (kind === "zoom") {
    const p = ramp(t, 0, len, ease.expoOut);
    return { scale: mix(ZOOM_IN_FROM, 1, p), blur: mix(ZOOM_BLUR, 0, p) };
  }
  if (kind === "whip") {
    const p = ramp(t, 0, len, ease.expoOut);
    return { x: mix(width, 0, p), smear: WHIP_SMEAR * (1 - p), chrome: ramp(t, len * 0.5, len, ease.linear) };
  }
  return {};
};

const leaving = (kind: string, after: number, len: number, width: number): Partial<Camera> => {
  if (kind === "push") return { x: mix(0, -width, ramp(after, 0, len, ease.expoInOut)) };
  if (kind === "zoom") {
    const p = ramp(after, 0, len, ease.in);
    return { scale: mix(1, ZOOM_OUT_TO, p), blur: mix(0, ZOOM_BLUR, p), chrome: 1 - ramp(after, 0, len * 0.5, ease.in) };
  }
  if (kind === "whip") {
    const p = ramp(after, 0, len, ease.in);
    return { x: mix(0, -width, p), smear: WHIP_SMEAR * p, chrome: 1 - ramp(after, 0, len * 0.3, ease.linear) };
  }
  return {};
};

export const useCamera = (): Camera => {
  const scene = useScene();
  const t = useTime();
  const { width } = useVideoConfig();
  const push = mix(1, scene.zoom, ramp(t, 0, scene.dur, ease.linear));
  const moves = {
    ...arriving(scene.tin, t, scene.tinLen, width),
    ...(t > scene.dur ? leaving(scene.tout, t - scene.dur, scene.toutLen, width) : {}),
  };
  return {
    x: moves.x ?? 0,
    scale: push * (moves.scale ?? 1),
    blur: moves.blur ?? 0,
    smear: moves.smear ?? 0,
    chrome: moves.chrome ?? 1,
  };
};
