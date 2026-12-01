import type { Point } from "../../../themes/legalizaobra-remotion";

export const MAP = { left: 140, top: 250, width: 1000, height: 760 };
export const PICKED: Point = { x: 640, y: 380 };
export const ZOOM = 1.8;
export const PIN_CARD = { left: 1220, top: 300, width: 560 };
export const ADD_BUTTON = { x: 1435, y: 640 };

export const PINS: Point[] = [
  { x: 160, y: 120 }, { x: 360, y: 240 }, { x: 860, y: 150 }, { x: 510, y: 540 }, { x: 200, y: 600 },
  { x: 780, y: 610 }, { x: 590, y: 280 }, { x: 740, y: 410 }, { x: 600, y: 440 },
];

export const zoomView = (at: number, duration = 0.8) => ({
  at,
  duration,
  scale: ZOOM,
  x: MAP.width / 2 / ZOOM - PICKED.x,
  y: MAP.height / 2 / ZOOM - PICKED.y,
});
