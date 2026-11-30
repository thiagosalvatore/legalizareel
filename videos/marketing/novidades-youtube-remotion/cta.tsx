import React from "react";
import { Img, staticFile, useVideoConfig } from "remotion";
import { useCue } from "../../../remotion/reel";
import { Card, Confetti, Rays, Settle, SlideIn, Stage, Sticker, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box } from "./layout";

export const Cta: React.FC = () => {
  const at = useCue();
  const { width, height } = useVideoConfig();
  const url = at("legalizaobra", 0.58) - 0.05;
  return (
    <Stage tone="brand" logo={false}>
      <div style={box(0, 170, 1920, { display: "flex", flexDirection: "column", alignItems: "center", gap: 44 })}>
        <Settle>
          <Card style={{ padding: "34px 56px", boxShadow: "14px 14px 0 rgba(0, 0, 0, .28)" }}>
            <Img src={staticFile("assets/brand/logo.png")} style={{ display: "block", width: 520 }} />
          </Card>
        </Settle>
        <WordsIn className="big s128" words={["Já", { text: "disponível", className: "hl" }]} at={[at("Já", 0.02), at("disponível", 0.04)].map((v) => v - 0.05)} />
        <SlideIn at={at("Acesse", 0.43) - 0.05} className="sub">
          Acesse
        </SlideIn>
        <div style={{ position: "relative" }}>
          <Rays at={url} color="var(--mint-2)" radius={300} />
          <Sticker at={url} rotation={-4}>
            <Card style={{ padding: "22px 48px", boxShadow: "12px 12px 0 rgba(0, 0, 0, .28)" }}>
              <span className="rm-sticker-text" style={{ fontSize: 76 }}>legalizaobra.com</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <Confetti at={url} width={width} height={height} />
    </Stage>
  );
};
