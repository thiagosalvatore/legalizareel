import React from "react";
import { Img, staticFile } from "remotion";
import { useCue } from "../../../remotion/reel";
import { Card, Check, Leave, MonthChip, Pop, Punch, Settle, Stage, Strike, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { COMPANY_COLOR } from "../novidades-dezembro-remotion/facts";
import { box, head } from "./layout";

export const Intro: React.FC = () => {
  const at = useCue();
  const features = [
    { title: "Decadência", word: at("decadência", 0.36), art: <span className="rm-mini"><MonthChip><Strike at={at("decadência", 0.36) + 0.3} color="var(--warning)">Nov/20</Strike></MonthChip></span> },
    { title: "Seu simulador", word: at("simulador", 0.57), art: <span className="rm-mini"><span style={{ width: 90, height: 90, borderRadius: 22, background: COMPANY_COLOR }} /><Tag>seu link</Tag></span> },
    { title: "Guias em lote", word: at("guias", 0.7), art: <span className="rm-mini">{[0, 1, 2].map((i) => <Check key={i} at={at("lote", 0.76) + i * 0.12} size={64} />)}</span> },
    { title: "Precisa de você", word: at("precisa", 0.88), art: <span className="rm-mini"><Tag tone="warning">2 guias atrasadas</Tag></span> },
  ];
  const quatro = at("quatro", 0.2);
  return (
    <Stage tone="brand">
      <Leave at={quatro - 0.25} variant="fade" style={box(660, 380, 600, { display: "flex", justifyContent: "center" })}>
        <Settle>
          <Card style={{ padding: "34px 56px", boxShadow: "14px 14px 0 rgba(0, 0, 0, .28)" }}>
            <Img src={staticFile("assets/brand/logo.png")} style={{ display: "block", width: 480 }} />
          </Card>
        </Settle>
      </Leave>
      <WordsIn className="big s128" style={head} words={["Quatro", { text: "novidades", className: "hl" }]} at={[quatro, at("novidades", 0.24)].map((t) => t - 0.05)} />
      <div style={box(100, 430, 1720, { display: "flex", gap: 40 })}>
        {features.map((feature, i) => (
          <Pop key={feature.title} at={feature.word - 0.05} tilt={-8} style={{ flex: 1 }}>
            <Punch at={feature.word + 0.4}>
              <Card className="rm-feature">
                <Tag>{i + 1}</Tag>
                {feature.art}
                <div className="big s56">{feature.title}</div>
              </Card>
            </Punch>
          </Pop>
        ))}
      </div>
    </Stage>
  );
};
