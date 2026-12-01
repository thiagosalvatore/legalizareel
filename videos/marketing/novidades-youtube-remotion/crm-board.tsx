import React from "react";
import { useCue } from "../../../remotion/reel";
import { ease, mix, ramp, useTime } from "../../../remotion/time";
import { Check, CrmCard, CrmColumn, Cursor, Leave, Stage, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { head } from "./layout";

const COLUMNS = ["Prospecção", "Em contato", "Orçamento enviado", "Negociação", "Fechado"];
const BOARD = { left: 100, top: 280, columnWidth: 330, step: 356, height: 720 };
const SLOT = { top: 90, step: 240, inset: 18 };
const HOP_HEIGHT = 50;
const DROP_TRAVEL = 0.5;

const columnX = (i: number) => BOARD.left + i * BOARD.step;
const slotStyle = (column: number, row: number): React.CSSProperties => ({
  position: "absolute",
  left: columnX(column) + SLOT.inset,
  top: BOARD.top + SLOT.top + row * SLOT.step,
  width: BOARD.columnWidth - SLOT.inset * 2,
});
const slotCenter = (column: number, row: number) => ({
  x: columnX(column) + BOARD.columnWidth / 2,
  y: BOARD.top + SLOT.top + row * SLOT.step + 70,
});

export const CrmBoard: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const travel = at("anda", 0.32);
  const closed = at("fechamento", 0.52);
  const hops = COLUMNS.length - 1;
  const progress = Math.min(hops, Math.max(0, ((t - travel) / (closed - travel)) * hops));
  const hop = Math.floor(Math.min(progress, hops - 1e-6));
  const within = progress - hop;
  const joseColumn = hop + ease.inOut(within);
  const joseLift = progress < hops ? Math.sin(within * Math.PI) * HOP_HEIGHT : 0;
  const grab = at("Arraste", 0.65) + 0.3;
  const drop = at("conversa", 0.83);
  const dragged = ramp(t, drop - DROP_TRAVEL, drop - 0.05, ease.inOut);
  const paulo = { ...slotStyle(1, 1), left: mix(columnX(1), columnX(2), dragged) + SLOT.inset, top: slotStyle(1, 1).top as number - (t > grab && t < drop ? 14 : 0) };
  return (
    <Stage tone="surface">
      <Leave at={travel - 0.1} variant="fade">
        <WordsIn className="big s110" style={head} words={["No", { text: "CRM", className: "hl" }]} at={[at("No", 0.01), at("CRM", 0.06)].map((v) => v - 0.05)} />
      </Leave>
      <Leave at={at("Arraste", 0.65) - 0.25} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Da", "prospecção", "ao", { text: "fechamento", className: "hl" }]}
          at={[at("da", 0.36), at("prospecção", 0.37), at("ao", 0.48), closed].map((v) => v - 0.05)}
        />
      </Leave>
      <WordsIn className="big s96" style={head} words={["Arraste", "o", { text: "card", className: "hl" }]} at={[at("Arraste", 0.65), at("o", 0.73), at("card", 0.75)].map((v) => v - 0.05)} />
      <div className="rm-compact">
        {COLUMNS.map((title, i) => (
          <CrmColumn key={title} title={title} style={{ position: "absolute", left: columnX(i), top: BOARD.top, width: BOARD.columnWidth, height: BOARD.height, boxSizing: "border-box" }} />
        ))}
        <div style={slotStyle(0, 1)}>
          <CrmCard name="Mariana Costa Lima" economia="Economia ≈ R$ 26 mil" />
        </div>
        <div style={slotStyle(1, 0)}>
          <CrmCard name="Juliana Martins" place="1 dia" />
        </div>
        <div style={slotStyle(2, 0)}>
          <CrmCard name="Incorporadora Vila Verde" value="R$ 42 mil" />
        </div>
        <div style={slotStyle(3, 0)}>
          <CrmCard name="Construtora Alto Padrão" value="R$ 65 mil" />
        </div>
        <div style={slotStyle(4, 1)}>
          <CrmCard name="Maria Ferreira" value="R$ 19 mil" />
        </div>
        <div style={paulo}>
          <CrmCard name="Paulo Henrique Santos" badge={<Tag tone="warning">Atrasado · 27/11</Tag>} />
        </div>
        <div style={{ ...slotStyle(0, 0), left: mix(columnX(0), columnX(hops), joseColumn / hops) + SLOT.inset, transform: `translateY(${-joseLift}px)` }}>
          <CrmCard name="Jose Carlos Mendes" economia="Economia ≈ R$ 30 mil" badge={<Check at={closed} size={40} />} />
        </div>
      </div>
      <Cursor clicks={[{ at: grab, ...slotCenter(1, 1) }, { at: drop, ...slotCenter(2, 1) }]} leaveAt={drop + 0.3} />
    </Stage>
  );
};
