import type React from "react";

export const HEAD_TOP = 290;
export const SIDE = 80;

export const head: React.CSSProperties = { position: "absolute", top: HEAD_TOP, left: SIDE, right: SIDE, textAlign: "center" };

export const place = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: "absolute",
  top,
  left: SIDE,
  right: SIDE,
  ...extra,
});
