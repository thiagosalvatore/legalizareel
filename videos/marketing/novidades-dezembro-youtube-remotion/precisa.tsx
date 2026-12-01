import React from "react";
import { useCue } from "../../../remotion/reel";
import {
  AttentionRow, Button, Card, CardIn, Check, Cursor, Focus, GuideRow, Highlight, Leave, Press, Rays, Ring, Settle, SlideIn, Stage, Sticker, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const ANDRADE = "Residência Andrade";
const ROWS = [
  { obra: ANDRADE, detail: "2 guias atrasadas", word: "atrasadas", fallback: 0.25 },
  { obra: ANDRADE, detail: "guia de Junho 2026 sem pagamento", word: "sem", fallback: 0.31 },
  { obra: ANDRADE, detail: "pagamento da guia de Julho 2026 não consultado", word: "consultadas", fallback: 0.45 },
  { obra: "Sobrado Ferreira", detail: "ainda não enviada ao eSocial" },
];
const VIEW_BUTTON = { x: 1180, y: 600 };

export const Precisa: React.FC = () => {
  const at = useCue();
  const obra = at("obra", 0.54) - 0.3;
  const direto = at("direto", 0.69) - 0.05;
  const mes = at("mês", 0.73) - 0.05;
  const quando = at("Quando", 0.76) - 0.2;
  const ok = at("tudo", 0.92, 1) - 0.05;
  const marks = ROWS.map((row) => (row.word ? at(row.word, row.fallback ?? 0) - 0.05 : undefined));
  return (
    <Stage tone="surface">
      <WordsIn
        className="big s96"
        style={head}
        words={["Precisa", "de", { text: "você", className: "hl" }]}
        at={[at("Precisa", 0.1), at("de", 0.15), at("você", 0.16)].map((v) => v - 0.05)}
      />
      <Focus at={quando} style={box(140, 270, 820)}>
        <Leave at={obra} variant="aside">
          <Settle>
            <Card className="rm-attention-card">
              <div className="rm-attention-card-head">
                Precisa de você <Tag tone="warning">{ROWS.length}</Tag>
              </div>
              {ROWS.map((row, i) => {
                const mark = marks[i];
                const next = marks[i + 1] ?? obra;
                const attention = (
                  <AttentionRow obra={row.obra} detail={mark === undefined ? row.detail : <Highlight at={mark} color="var(--warning)">{row.detail}</Highlight>} />
                );
                return (
                  <SlideIn key={row.detail} at={0.15 + i * 0.15}>
                    {mark === undefined ? (
                      <Focus at={marks[0] ?? 0}>{attention}</Focus>
                    ) : (
                      <div style={{ position: "relative" }}>
                        <Ring at={mark} color="var(--warning)" />
                        <Focus at={next - 0.1}>{attention}</Focus>
                      </div>
                    )}
                  </SlideIn>
                );
              })}
            </Card>
          </Settle>
        </Leave>
      </Focus>
      <Focus at={quando} style={box(1000, 270, 780, { display: "flex", flexDirection: "column", gap: 30 })}>
        <CardIn at={obra + 0.1} from="right">
          <Card className="rm-sheet">
            <div className="big s64">Guias</div>
            <p className="rm-sheet-text">
              As guias de Agosto 2026 e Setembro 2026 não foram geradas automaticamente. Gere agora; elas saem com multa e juros.
            </p>
            <Press at={direto} style={{ alignSelf: "flex-start" }}>
              <Button variant="secondary">Ver guias</Button>
            </Press>
          </Card>
        </CardIn>
        <CardIn at={direto + 0.3} from="down" distance={160} tilt={0}>
          <div style={{ position: "relative" }}>
            <Ring at={mes} color="var(--warning)" />
            <GuideRow tone="warning" month="Agosto 2026" value={<span className="hl-warn">A gerar</span>} status={<Tag tone="warning">!</Tag>} />
          </div>
        </CardIn>
      </Focus>
      <div style={box(260, 440, 1400, { display: "flex", justifyContent: "center" })}>
        <div style={{ position: "relative" }}>
          <Rays at={ok} radius={420} />
          <Sticker at={ok} rotation={-3}>
            <Card style={{ display: "flex", alignItems: "center", gap: 26, padding: "34px 46px" }}>
              <Check at={ok + 0.1} size={80} />
              <span className="big s64">Tudo em dia — nenhuma obra precisa de você.</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <Cursor clicks={[{ at: direto, ...VIEW_BUTTON }]} leaveAt={direto + 0.6} />
    </Stage>
  );
};
