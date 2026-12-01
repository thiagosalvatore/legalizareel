import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import {
  Button, Card, CardIn, Check, Cursor, GuideRow, Leave, Press, RunPanel, Settle, Stage, Swap, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";

const PENDING = ["Agosto 2026", "Setembro 2026"];
const STEP = 0.55;
const BULK_BUTTON = { x: 420, y: 740 };

const runTitle = (done: number) =>
  done >= PENDING.length ? `${PENDING.length} guias geradas` : `Gerando as guias: ${done} de ${PENDING.length} · enviando ${PENDING[done]}`;

export const GuiasObra: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const gere = at("Gere", 0.2);
  const clique = at("clique", 0.75) - 0.05;
  const doneAt = PENDING.map((_, i) => clique + STEP * (i + 1));
  const done = doneAt.filter((time) => t >= time).length;
  return (
    <Stage tone="surface">
      <Leave at={gere - 0.2} variant="fade">
        <WordsIn
          className="big s128"
          style={head}
          words={["Fim", "de", { text: "mês?", className: "hl" }]}
          at={[at("Fim", 0.02), at("de", 0.08), at("mês", 0.1)].map((v) => v - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Todas", "as", "guias,", "um", { text: "clique", className: "hl" }]}
        at={[at("todas", 0.28), at("as", 0.35), at("guias", 0.38), at("um", 0.73), clique]}
      />
      <Settle style={place(560)}>
        <Card style={{ display: "flex", flexDirection: "column", gap: 24, padding: 40 }}>
          <div className="big s64">Residência Andrade</div>
          <Press at={clique} style={{ alignSelf: "flex-start" }}>
            <Button variant="secondary">Gerar todas as guias pendentes ({PENDING.length})</Button>
          </Press>
          <GuideRow month="Julho 2026" value="Guia gerada" status={<Check at={-1} size={52} />} />
          {PENDING.map((month, i) => (
            <GuideRow
              key={month}
              tone={t < doneAt[i] ? "warning" : undefined}
              month={month}
              value={<Swap at={[doneAt[i]]} values={[<span className="hl-warn">A gerar</span>, "Guia gerada"]} />}
              status={t < doneAt[i] ? <Tag tone="warning">!</Tag> : <Check at={doneAt[i]} size={52} />}
            />
          ))}
        </Card>
      </Settle>
      <div style={place(1250)}>
        <CardIn at={clique + 0.1} from="down" distance={200} tilt={0}>
          <RunPanel title={runTitle(done)} progress={done / PENDING.length}>
            Você pode sair desta página enquanto isso.
          </RunPanel>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: clique, ...BULK_BUTTON }]} leaveAt={clique + 0.5} />
    </Stage>
  );
};
