import React from "react";
import { Img, staticFile, useVideoConfig } from "remotion";
import { useScene } from "../../remotion/reel";
import { useCamera } from "./camera";
import { SlideIn } from "./tricks";

export type Tone = "light" | "surface" | "brand" | "deep";

const LOGO = "assets/brand/logo.png";
const BARE_LOGO_TONES: Tone[] = ["light", "surface"];

const Logo: React.FC<{ tone: Tone }> = ({ tone }) =>
  BARE_LOGO_TONES.includes(tone) ? (
    <Img className="logo" src={staticFile(LOGO)} />
  ) : (
    <div className="logo-pill">
      <Img src={staticFile(LOGO)} />
    </div>
  );

export const Stage: React.FC<{ tone?: Tone; logo?: boolean; children?: React.ReactNode }> = ({
  tone = "light",
  logo = true,
  children,
}) => {
  const scene = useScene();
  const { width, height } = useVideoConfig();
  const cam = useCamera();
  const smearId = `smear-${scene.id}`;
  const filter = [cam.blur > 0.05 ? `blur(${cam.blur}px)` : "", cam.smear > 0.5 ? `url(#${smearId})` : ""]
    .join(" ")
    .trim();
  return (
    <div
      className={`stage ${tone} ${width > height ? "landscape" : ""}`}
      style={{ transform: `translateX(${cam.x}px) scale(${cam.scale})`, filter: filter || undefined }}
    >
      {cam.smear > 0.5 && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={smearId} x="-10%" y="0" width="120%" height="100%">
            <feGaussianBlur stdDeviation={`${cam.smear} 0`} />
          </filter>
        </svg>
      )}
      {children}
      {logo && (
        <div
          className="chrome"
          style={{ transform: `scale(${1 / cam.scale}) translateX(${-cam.x}px)`, opacity: cam.chrome }}
        >
          <Logo tone={tone} />
        </div>
      )}
    </div>
  );
};

export const Placeholder: React.FC = () => {
  const scene = useScene();
  return (
    <Stage tone="deep">
      <div className="center">
        <div className="sub">{scene.id}</div>
        <SlideIn at={0.1}>
          <div className="big s80">{scene.words.map(([word]) => word).join(" ")}</div>
        </SlideIn>
      </div>
    </Stage>
  );
};

export * from "./tricks";
export * from "./marks";
export * from "./text";
export * from "./pointer";
export * from "./fanfare";
export * from "./mocks";
