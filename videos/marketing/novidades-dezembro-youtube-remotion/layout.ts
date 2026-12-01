import type React from "react";

export const head: React.CSSProperties = { position: "absolute", top: 110, left: 140, right: 140, textAlign: "center" };

export const box = (left: number, top: number, width: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: "absolute",
  left,
  top,
  width,
  ...extra,
});

export const GUIDE_VALUE = "R$ 5.906,40";
