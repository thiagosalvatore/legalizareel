import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import { Card, Highlight, MonthChip, Pop, Ring, Settle, Slam, SlideIn, Stage, Sticker, Strike, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { DECAYED, MONTHS } from "../novidades-dezembro-remotion/facts";
import { box } from "./layout";

const LAST_DECAYED = DECAYED - 1;
const STRIKE_STAGGER = 0.08;

export const DecadenciaRegra: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const novembro = at("novembro", 0.77) - 0.05;
  const decayed = at("decaíram", 0.93) - 0.3;
  return (
    <Stage tone="light">
      <WordsIn className="big s110" style={box(140, 200, 820)} words={["A", { text: "decadência", className: "hl" }]} at={[at("a", 0.07), at("decadência", 0.08)].map((v) => v - 0.05)} />
      <div style={box(140, 370, 820, { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 30 })}>
        <Pop at={at("lei", 0.17) - 0.05} tilt={-6}>
          <Tag tone="teal">Pela lei · CTN art. 173, I</Tag>
        </Pop>
        <Slam at={at("cinco", 0.25) - 0.05}>
          <div className="big s150">Após <span className="hl">5 anos</span></div>
        </Slam>
        <SlideIn at={at("não", 0.37) - 0.2}>
          <p className="rm-sheet-text" style={{ fontSize: 44 }}>
            a Receita <Highlight at={at("cobrar", 0.43) - 0.05}>não pode mais cobrar</Highlight> o INSS de um mês que{" "}
            <Highlight at={at("ninguém", 0.57) - 0.05}>ninguém pagou</Highlight>.
          </p>
        </SlideIn>
      </div>
      <div style={box(1060, 200, 720, { display: "flex", flexDirection: "column", alignItems: "center", gap: 34 })}>
        <Pop at={at("Hoje", 0.64) - 0.05} tilt={6}>
          <Tag tone="mint" style={{ fontSize: 36 }}>Hoje: 01/12/2026</Tag>
        </Pop>
        <Settle style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, width: "100%" }}>
          {MONTHS.map((month, i) => {
            const strikeAt = decayed + i * STRIKE_STAGGER;
            const chip = (
              <MonthChip className={i < DECAYED && t >= strikeAt ? "decayed" : ""} style={{ width: "100%", boxSizing: "border-box" }}>
                {i < DECAYED ? <Strike at={strikeAt} color="var(--warning)">{month}</Strike> : month}
              </MonthChip>
            );
            return (
              <div key={month} style={{ position: "relative" }}>
                {i === LAST_DECAYED && <Ring at={novembro} color="var(--warning)" />}
                {chip}
              </div>
            );
          })}
        </Settle>
        <Sticker at={at("2020", 0.82) - 0.05} rotation={-3}>
          <Card style={{ padding: "22px 34px" }}>
            <span className="rm-sticker-text" style={{ fontSize: 48 }}>Até Novembro 2020: decaído</span>
          </Card>
        </Sticker>
      </div>
    </Stage>
  );
};
