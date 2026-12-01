import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import { Button, Card, Check, Cursor, FilterChip, GuideRow, Press, Rays, Settle, Stage, Sticker, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";
import { MONTH, OBRAS } from "./obras";

const STAGGER = 0.22;
const GENERATE_BUTTON = { x: 300, y: 790 };

export const GuiasMes: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const press = at("obras", 0.47) - 0.05;
  const vez = at("vez", 0.63);
  const doneAt = OBRAS.map((_, i) => vez - 0.5 + STAGGER * i);
  return (
    <Stage tone="light">
      <WordsIn
        className="big s96"
        style={head}
        words={["Guias", "do", "mês,", "todas", "as", { text: "obras", className: "hl" }]}
        at={[at("guias", 0.1), at("do", 0.18), at("mês", 0.21), at("todas", 0.3), at("as", 0.38, 1), at("obras", 0.47)].map((v) => v - 0.05)}
      />
      <Settle style={place(560)}>
        <Card style={{ display: "flex", flexDirection: "column", gap: 24, padding: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span className="big s64">Guias do mês</span>
            <FilterChip>{MONTH}</FilterChip>
          </div>
          <Press at={press} style={{ alignSelf: "flex-start" }}>
            <Button>Gerar as guias ({OBRAS.length})</Button>
          </Press>
          {OBRAS.map(({ obra, client }, i) => (
            <GuideRow
              key={obra}
              month={
                <>
                  {obra}
                  <div className="rm-note" style={{ fontSize: 30, fontWeight: 500, color: "#636363" }}>{client}</div>
                </>
              }
              value={null}
              status={t < doneAt[i] ? <Tag tone="warning">!</Tag> : <Check at={doneAt[i]} size={52} />}
            />
          ))}
        </Card>
      </Settle>
      <div style={place(1380, { display: "flex", justifyContent: "center" })}>
        <div style={{ position: "relative" }}>
          <Rays at={vez + 0.3} radius={300} />
          <Sticker at={vez + 0.3} rotation={-4}>
            <Tag tone="teal" style={{ fontSize: 44, padding: "18px 38px" }}>
              {OBRAS.length} guias geradas
            </Tag>
          </Sticker>
        </div>
      </div>
      <Cursor clicks={[{ at: press, ...GENERATE_BUTTON }]} leaveAt={press + 0.5} />
    </Stage>
  );
};
