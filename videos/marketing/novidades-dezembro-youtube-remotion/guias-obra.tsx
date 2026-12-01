import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import {
  Button, Card, CardIn, Check, Cursor, GuideRow, Highlight, Leave, Press, RunPanel, Settle, Stage, Swap, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const PENDING = ["Agosto 2026", "Setembro 2026"];
const BULK_BUTTON = { x: 474, y: 442 };
const CONFIRM_BUTTON = { x: 1564, y: 800 };

const runTitle = (done: number) =>
  done >= PENDING.length ? `${PENDING.length} guias geradas` : `Gerando as guias: ${done} de ${PENDING.length} · enviando ${PENDING[done]}`;

export const GuiasObra: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const gerar = at("Gerar", 0.22) - 0.05;
  const confirme = at("Confirme", 0.38) + 0.1;
  const doneAt = [at("antigo", 0.7) - 0.05, at("novo", 0.8) - 0.05];
  const done = doneAt.filter((time) => t >= time).length;
  return (
    <Stage tone="surface">
      <WordsIn className="big s96" style={head} words={["Agora,", "as", { text: "guias", className: "hl" }]} at={[at("Agora", 0.01), at("as", 0.05), at("guias", 0.06)].map((v) => v - 0.05)} />
      <Settle style={box(120, 270, 860)}>
        <Card style={{ display: "flex", flexDirection: "column", gap: 24, padding: 40 }}>
          <div className="big s64">Residência Andrade</div>
          <Press at={gerar} style={{ alignSelf: "flex-start" }}>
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
      <Leave at={confirme + 0.35} variant="fade" style={box(1020, 270, 760)}>
        <CardIn at={gerar + 0.3} from="right">
          <Card className="rm-sheet">
            <div className="big s64">Gerar {PENDING.length} guias?</div>
            <p className="rm-sheet-text">
              Vamos enviar ao eSocial e gerar as guias de {PENDING[0]} a {PENDING[1]}, do mês mais antigo para o mais recente.
            </p>
            <p className="rm-sheet-text"><b>{PENDING.length} delas já saem com multa e juros.</b></p>
            <div className="rm-sheet-actions">
              <Button variant="secondary">Cancelar</Button>
              <Press at={confirme}>
                <Button>Sim, gerar {PENDING.length} guias</Button>
              </Press>
            </div>
          </Card>
        </CardIn>
      </Leave>
      <div style={box(1020, 300, 760)}>
        <CardIn at={confirme + 0.45} from="down" distance={160} tilt={0}>
          <RunPanel title={runTitle(done)} progress={done / PENDING.length}>
            Cada mês leva alguns minutos. <Highlight at={at("Você", 0.84) - 0.05}>Você pode sair desta página</Highlight>: as guias continuam sendo geradas.
          </RunPanel>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: gerar, ...BULK_BUTTON }, { at: confirme, ...CONFIRM_BUTTON }]} leaveAt={confirme + 0.5} />
    </Stage>
  );
};
