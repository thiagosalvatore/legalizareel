import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import {
  Card, CardIn, Check, Checkbox, Cursor, Field, Leave, MonthChip, Pop, Rays, Settle, Stage, Sticker, Strike, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { DECAYED, DECAYED_NOTE, MONTHS } from "./facts";
import { head, place } from "./layout";

const CHECKBOX = { x: 186, y: 812 };
const DROP_STAGGER = 0.08;

export const Decadencia: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const old = at("cinco", 0.34);
  const drop = at("saem", 0.43) - 0.1;
  const formIn = at("É", 0.58, 1) - 0.2;
  const marcar = at("marcar", 0.64) - 0.05;
  return (
    <Stage tone="light">
      <Leave at={formIn} variant="fade">
        <WordsIn className="big s110" style={head} words={["A", { text: "decadência", className: "hl" }]} at={[at("a", 0.04), at("decadência", 0.05)].map((v) => v - 0.05)} />
      </Leave>
      <WordsIn
        className="big s110"
        style={head}
        words={["É", "só", { text: "marcar", className: "hl" }]}
        at={[formIn + 0.15, at("só", 0.62), marcar].map((v) => v - 0.05)}
      />
      <Leave at={formIn} variant="fade" style={place(560, { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 })}>
        {MONTHS.map((month, i) => {
          const decayed = i < DECAYED;
          const chip = (
            <Settle at={0}>
              <MonthChip className={decayed && t >= old ? "decayed" : ""} style={{ width: "100%" }}>
                {decayed ? <Strike at={drop + i * DROP_STAGGER - 0.2} color="var(--warning)">{month}</Strike> : month}
              </MonthChip>
            </Settle>
          );
          return decayed ? <Leave key={month} at={drop + i * DROP_STAGGER} variant="drop">{chip}</Leave> : <div key={month}>{chip}</div>;
        })}
      </Leave>
      <Leave at={formIn} variant="fade" style={place(1000, { textAlign: "center" })}>
        <WordsIn className="big s80" words={["Mais", "de", { text: "5 anos", className: "hl-warn" }]} at={[at("mais", 0.29), at("de", 0.32), old].map((v) => v - 0.05)} />
      </Leave>
      <div style={place(560)}>
        <CardIn at={formIn} from="right">
          <Card style={{ display: "flex", flexDirection: "column", gap: 28, padding: 40 }}>
            <Field label="Início da obra">06/2020</Field>
            <Checkbox label="Aplicar decadência" checkedAt={marcar}>
              Os meses até Novembro 2020 têm mais de 5 anos e saem do cálculo.
            </Checkbox>
          </Card>
        </CardIn>
      </div>
      <div style={place(1060, { display: "flex", justifyContent: "center" })}>
        <div style={{ position: "relative" }}>
          <Rays at={marcar + 0.25} radius={330} />
          <Sticker at={marcar + 0.25} rotation={-3}>
            <Card style={{ display: "flex", alignItems: "center", gap: 26, padding: "28px 36px", maxWidth: 860 }}>
              <Check at={marcar + 0.35} size={72} />
              <span className="big s56">{DECAYED_NOTE}</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <div style={place(1330, { display: "flex", justifyContent: "center", gap: 24 })}>
        <Pop at={at("simulação", 0.75) - 0.05} tilt={-8}>
          <Tag tone="teal" style={{ fontSize: 40, padding: "14px 30px" }}>Na simulação</Tag>
        </Pop>
        <Pop at={at("obra", 0.91) - 0.05} tilt={8}>
          <Tag tone="teal" style={{ fontSize: 40, padding: "14px 30px" }}>Na obra</Tag>
        </Pop>
      </div>
      <Cursor clicks={[{ at: marcar, ...CHECKBOX }]} leaveAt={marcar + 0.6} />
    </Stage>
  );
};
