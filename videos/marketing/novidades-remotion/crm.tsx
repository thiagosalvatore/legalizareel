import React from "react";
import { useCue } from "../../../remotion/reel";
import { ease, mix, ramp, useTime } from "../../../remotion/time";
import {
  Camera, Card, Check, CrmCard, CrmColumn, Hop, Leave, Rays, Ring, Shake, Slam, Stage, Tag, WordsIn, type CameraMove,
} from "../../../themes/legalizaobra-remotion";
import { head } from "./layout";

const BOARD_TOP = 600;
const COLUMN_WIDTH = 600;
const COLUMN_STEP = 640;
const BOARD_LEFT = 60;
const SLOT_TOP = 110;
const SLOT_STEP = 250;
const SCREEN_CENTER = 540;
const COLUMNS = ["Prospecção", "Em contato", "Orçamento enviado", "Negociação", "Fechado"];

const columnX = (i: number) => BOARD_LEFT + i * COLUMN_STEP;
const centerOn = (boardX: number, scale: number, at: number, duration: number): CameraMove => ({
  at,
  duration,
  scale,
  x: SCREEN_CENTER / scale - boardX,
  y: 0,
});
const slot = (column: number, row: number): React.CSSProperties => ({
  position: "absolute",
  left: columnX(column) + 26,
  top: SLOT_TOP + row * SLOT_STEP,
  width: COLUMN_WIDTH - 52,
});

export const Crm: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const travel = at("anda", 0.24);
  const closed = at("fechamento", 0.4);
  const late = at("atrasado", 0.58);
  const cards = at("cards", 0.7);
  const quote = at("orçamento", 0.88) - 0.05;
  const moves = at("sai", 0.93);
  const travelled = ramp(t, travel, closed, ease.expoInOut);
  const autoMove = ramp(t, moves - 0.1, moves + 0.35, ease.expoInOut);
  const camera: CameraMove[] = [
    centerOn(columnX(0) + COLUMN_WIDTH / 2, 1, -1, 0),
    centerOn(columnX(4) + COLUMN_WIDTH / 2, 1, travel, closed - travel),
    centerOn(columnX(1) + COLUMN_WIDTH / 2, 1, at("Você", 0.48) - 0.2, 0.8),
    centerOn(columnX(2), 0.82, cards - 0.3, 0.9),
  ];
  return (
    <Stage tone="surface">
      <Leave at={travel + 0.2} variant="fade">
        <WordsIn className="big s110" style={head} words={["No", { text: "CRM", className: "hl" }]} at={[at("No", 0.01), at("CRM", 0.05)].map((v) => v - 0.05)} />
      </Leave>
      <Leave at={at("Você", 0.48) - 0.2} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Da", "prospecção", "ao", { text: "fechamento", className: "hl" }]}
          at={[at("da", 0.28), at("prospecção", 0.3), at("ao", 0.37), closed].map((v) => v - 0.05)}
        />
      </Leave>
      <Leave at={cards - 0.35} variant="fade">
        <WordsIn className="big s96" style={head} words={["Quem", "está", { text: "atrasado", className: "hl-warn" }]} at={[at("quem", 0.53), at("está", 0.56), late].map((v) => v - 0.05)} />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Os", "cards", "andam", { text: "sozinhos", className: "hl" }]}
        at={[at("os", 0.69), cards, at("andam", 0.75), at("sozinhos", 0.79)].map((v) => v - 0.05)}
      />
      <Camera moves={camera} style={{ position: "absolute", top: BOARD_TOP, left: 0, width: columnX(5), height: 1000 }}>
        {COLUMNS.map((title, i) => (
          <CrmColumn key={title} title={title} style={{ position: "absolute", left: columnX(i), top: 0, width: COLUMN_WIDTH, height: 820 }} />
        ))}
        <div style={slot(0, 1)}>
          <CrmCard name="Mariana Costa Lima" place="Cambuí · Campinas" economia="Economia ≈ R$ 26 mil" />
        </div>
        <div style={slot(1, 1)}>
          <Shake at={late}>
            <div style={{ position: "relative" }}>
              <Ring at={late} color="var(--warning)" />
              <CrmCard name="Paulo Henrique Santos" economia="Economia R$ 31 mil" badge={<Tag tone="warning">Atrasado · 27/11</Tag>} />
            </div>
          </Shake>
        </div>
        <div style={slot(2, 0)}>
          <CrmCard name="Incorporadora Vila Verde" economia="Economia R$ 169 mil" value="R$ 42 mil" />
        </div>
        <div style={slot(3, 0)}>
          <CrmCard name="Construtora Alto Padrão" economia="Economia R$ 72 mil" badge={<Tag>Contato hoje</Tag>} value="R$ 65 mil" />
        </div>
        <div style={slot(4, 1)}>
          <CrmCard name="Maria Ferreira" place="Obra criada" value="R$ 19 mil" />
        </div>
        <div style={{ ...slot(0, 0), left: mix(columnX(0), columnX(4), travelled) + 26 }}>
          <CrmCard name="Jose Carlos Mendes" place="Castelo · Campinas" economia="Economia ≈ R$ 30 mil" badge={<Check at={closed} size={48} />} />
        </div>
        <div style={{ ...slot(1, 0), left: mix(columnX(1), columnX(2), autoMove) + 26, top: SLOT_TOP + autoMove * SLOT_STEP }}>
          <Hop at={moves - 0.1} height={60}>
            <div style={{ position: "relative" }}>
              <Rays at={moves + 0.35} radius={300} />
              <CrmCard name="Juliana Martins" place="1 dia" />
            </div>
          </Hop>
        </div>
        <div style={{ position: "absolute", left: columnX(1) + 330, top: SLOT_TOP - 60, zIndex: 20 }}>
          <Slam at={quote} tilt={8}>
            <Card style={{ padding: "18px 26px", transform: "rotate(6deg)" }}>
              <span className="rm-note">Orçamento criado</span>
            </Card>
          </Slam>
        </div>
      </Camera>
    </Stage>
  );
};
