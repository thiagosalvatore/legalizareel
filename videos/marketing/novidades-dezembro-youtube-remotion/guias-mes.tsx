import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import {
  Button, Card, CardIn, Check, Cursor, FilterChip, GuideRow, Highlight, Leave, Press, Settle, SlideIn, Stage, Swap, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { OBRAS } from "../novidades-dezembro-remotion/obras";
import { box, head } from "./layout";

const MONTHS = ["Novembro 2026", "Outubro 2026", "Setembro 2026", "Agosto 2026", "Julho 2026", "Junho 2026"];
const LATE_MONTH = 1;
const STAGGER = 0.22;
const GENERATE_BUTTON = { x: 344, y: 508 };
const MONTH_CHIP = { x: 700, y: 350 };
const MENU_TOP = 400;
const MENU_ITEM = 62;
const LATE_ITEM = { x: 700, y: MENU_TOP + 20 + MENU_ITEM * LATE_MONTH + MENU_ITEM / 2 };

export const GuiasMes: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const press = at("todas", 0.41) - 0.05;
  const doneAt = OBRAS.map((_, i) => at("vez", 0.51) - 0.4 + STAGGER * i);
  const menu = at("Se", 0.56) - 0.05;
  const picked = at("venceu", 0.62) - 0.05;
  const aviso = at("aviso", 0.7) - 0.1;
  const pending = (i: number) => t < doneAt[i] || t >= picked;
  return (
    <Stage tone="light">
      <WordsIn className="big s96" style={head} words={["Guias", "do", { text: "mês", className: "hl" }]} at={[at("Guias", 0.2), at("do", 0.24), at("mês", 0.26)].map((v) => v - 0.05)} />
      <Settle style={box(120, 270, 860)}>
        <Card style={{ display: "flex", flexDirection: "column", gap: 24, padding: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span className="big s56" style={{ whiteSpace: "nowrap" }}>Guias do mês</span>
            <Press at={menu}>
              <FilterChip><Swap at={[picked]} values={MONTHS.slice(0, LATE_MONTH + 1)} /></FilterChip>
            </Press>
          </div>
          <span className="rm-note" style={{ color: "#636363" }}>{OBRAS.length} obras com a guia a gerar.</span>
          <Press at={press} style={{ alignSelf: "flex-start" }}>
            <Button>Gerar as guias ({OBRAS.length})</Button>
          </Press>
          {OBRAS.map(({ obra, client }, i) => (
            <GuideRow
              key={obra}
              month={
                <>
                  {obra}
                  <div className="rm-note" style={{ fontSize: 28, fontWeight: 500, color: "#636363" }}>{client}</div>
                </>
              }
              value={null}
              status={pending(i) ? <Tag tone="warning">!</Tag> : <Check at={doneAt[i]} size={52} />}
            />
          ))}
        </Card>
      </Settle>
      <Leave at={picked + 0.3} variant="fade" style={box(560, MENU_TOP, 320, { zIndex: 30 })}>
        <SlideIn at={menu + 0.1} from="up" distance={20}>
          <div className="rm-nav">
            {MONTHS.map((month, i) => (
              <span key={month} className={`rm-nav-item ${i === LATE_MONTH && t >= picked ? "active" : ""}`} style={{ padding: "12px 20px", fontSize: 28 }}>
                {month}
              </span>
            ))}
          </div>
        </SlideIn>
      </Leave>
      <div style={box(1040, 270, 740)}>
        <CardIn at={aviso} from="right">
          <Card className="rm-sheet">
            <div className="big s64">Gerar as guias de {MONTHS[LATE_MONTH]}?</div>
            <p className="rm-sheet-text">
              Vamos enviar ao eSocial e gerar a guia de {OBRAS.length} obras. As guias de um mesmo cliente saem uma depois da outra.
            </p>
            <p className="rm-sheet-text">
              <b>
                Elas já saem com <Highlight at={at("multa", 0.87) - 0.05} color="var(--warning)">multa</Highlight> e{" "}
                <Highlight at={at("juros", 0.93) - 0.05} color="var(--warning)">juros</Highlight>.
              </b>
            </p>
            <div className="rm-sheet-actions">
              <Button variant="secondary">Cancelar</Button>
              <Button>Sim, gerar {OBRAS.length} guias</Button>
            </div>
          </Card>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: press, ...GENERATE_BUTTON }, { at: menu, ...MONTH_CHIP }, { at: picked, ...LATE_ITEM }]} leaveAt={picked + 0.5} />
    </Stage>
  );
};
