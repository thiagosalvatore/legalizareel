import React from "react";
import { Img, staticFile, useVideoConfig } from "remotion";
import { useCue, useScene } from "../../../remotion/reel";
import { Card, Check, Confetti, Pop, Rays, Settle, Stage, Sticker, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { place } from "./layout";

const FEATURES = ["Decadência", "Simulador com a sua marca", "Guias em um clique", "Precisa de você"];

export const Cta: React.FC = () => {
  const at = useCue();
  const { width, height } = useVideoConfig();
  const { featuresAt, urlAt: url } = useScene().vars as { featuresAt: number[]; urlAt: number };
  return (
    <Stage tone="brand" logo={false}>
      <div style={place(330, { display: "flex", flexDirection: "column", alignItems: "center", gap: 56 })}>
        <Settle>
          <Card style={{ padding: "34px 56px", boxShadow: "14px 14px 0 rgba(0, 0, 0, .28)" }}>
            <Img src={staticFile("assets/brand/logo.png")} style={{ display: "block", width: 560 }} />
          </Card>
        </Settle>
        <WordsIn className="big s128" words={["Já", { text: "disponível", className: "hl" }]} at={[at("Já", 0.02), at("disponível", 0.04)].map((v) => v - 0.05)} />
        <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 760 }}>
          {FEATURES.map((feature, i) => (
            <Pop key={feature} at={featuresAt[i]} tilt={-6}>
              <Tag style={{ display: "flex", gap: 22, fontSize: 40, padding: "16px 30px", background: "var(--white)", color: "var(--teal)" }}>
                <Check at={featuresAt[i] + 0.1} size={52} />
                {feature}
              </Tag>
            </Pop>
          ))}
        </div>
        <div style={{ position: "relative" }}>
          <Rays at={url} color="var(--mint-2)" radius={280} />
          <Sticker at={url} rotation={-4}>
            <Card style={{ padding: "22px 44px", boxShadow: "12px 12px 0 rgba(0, 0, 0, .28)" }}>
              <span className="rm-sticker-text">legalizaobra.com</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <Confetti at={url} width={width} height={height} />
    </Stage>
  );
};
