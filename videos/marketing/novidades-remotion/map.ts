import type { CameraMove, Point } from "../../../themes/legalizaobra-remotion";

export const MAP = { top: 600, width: 920, height: 800 };
export const PICKED: Point = { x: 610, y: 380 };
export const ZOOM = 2.4;

export const PINS: Point[] = [
  { x: 150, y: 120 }, { x: 330, y: 250 }, { x: 790, y: 160 }, { x: 470, y: 560 }, { x: 180, y: 640 },
  { x: 720, y: 640 }, { x: 540, y: 300 }, { x: 680, y: 420 }, { x: 560, y: 440 },
];

export const zoomedOn = (target: Point, frameHeight: number, at: number, duration = 0.8): CameraMove => ({
  at,
  duration,
  scale: ZOOM,
  x: MAP.width / 2 / ZOOM - target.x,
  y: frameHeight / 2 / ZOOM - target.y,
});
