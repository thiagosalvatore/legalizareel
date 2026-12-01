import React from "react";
import { Img, staticFile } from "remotion";
import { useCue } from "../../../remotion/reel";
import { Card, ChatBubble, Check, Leave, Pop, Punch, Settle, Stage, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const MiniPins: React.FC = () => (
  <div className="rm-mini rm-mini-map">
    {[[40, 30], [150, 70], [250, 24], [200, 80]].map(([x, y]) => (
      <span key={`${x}-${y}`} className="rm-pin" style={{ left: x, top: y }} />
    ))}
  </div>
);

const MiniBoard: React.FC = () => (
  <div className="rm-mini rm-mini-board">
    {[2, 3, 1].map((cards, i) => (
      <div key={i} className="rm-mini-column">
        {Array.from({ length: cards }, (_, j) => (
          <span key={j} />
        ))}
      </div>
    ))}
  </div>
);

export const Intro: React.FC = () => {
  const at = useCue();
  const features = [
    { title: "Guia DARF conferida", word: at("guia", 0.33), art: <span className="rm-mini"><Check at={at("conferida", 0.4)} size={70} /><Tag tone="teal">Paga</Tag></span> },
    { title: "Mapa de obras", word: at("mapa", 0.5), art: <MiniPins /> },
    { title: "CRM", word: at("CRM", 0.65), art: <MiniBoard /> },
    { title: "Claude e Codex", word: at("Claude", 0.83), art: <span className="rm-mini"><ChatBubble>Oi!</ChatBubble></span> },
  ];
  const quatro = at("quatro", 0.18);
  return (
    <Stage tone="brand">
      <Leave at={quatro - 0.25} variant="fade" style={box(660, 380, 600, { display: "flex", justifyContent: "center" })}>
        <Settle>
          <Card style={{ padding: "34px 56px", boxShadow: "14px 14px 0 rgba(0, 0, 0, .28)" }}>
            <Img src={staticFile("assets/brand/logo.png")} style={{ display: "block", width: 480 }} />
          </Card>
        </Settle>
      </Leave>
      <WordsIn className="big s128" style={head} words={["Quatro", { text: "novidades", className: "hl" }]} at={[quatro, at("novidades", 0.21)].map((t) => t - 0.05)} />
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
