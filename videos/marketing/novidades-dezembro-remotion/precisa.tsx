import React from "react";
import { useCue } from "../../../remotion/reel";
import { AttentionRow, Card, Focus, Highlight, Ring, Settle, Shake, SlideIn, Stage, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";

const ANDRADE = "Residência Andrade";
const ROWS = [
  { obra: ANDRADE, detail: "2 guias atrasadas" },
  { obra: ANDRADE, detail: "guia de Junho 2026 sem pagamento" },
  { obra: ANDRADE, detail: "pagamento da guia de Julho 2026 não consultado" },
  { obra: "Sobrado Ferreira", detail: "ainda não enviada ao eSocial" },
];

export const Precisa: React.FC = () => {
  const at = useCue();
  const late = at("atrasadas", 0.6) - 0.05;
  const unpaid = at("sem", 0.81) - 0.05;
  const marked = [late, unpaid];
  const focusAt = late - 0.1;
  return (
    <Stage tone="surface">
      <WordsIn
        className="big s96"
        style={head}
        words={["O", "que", "precisa", "de", { text: "você", className: "hl" }]}
        at={[at("o", 0.32), at("que", 0.33), at("precisa", 0.35), at("de", 0.41), at("você", 0.43)].map((v) => v - 0.05)}
      />
      <Settle style={place(560)}>
        <Card className="rm-attention-card">
          <div className="rm-attention-card-head">
            Precisa de você <Tag tone="warning">{ROWS.length}</Tag>
          </div>
          {ROWS.map((row, i) => {
            const mark = marked[i];
            const detail = mark === undefined ? row.detail : <Highlight at={mark} color="var(--warning)">{row.detail}</Highlight>;
            const attention = <AttentionRow obra={row.obra} detail={detail} />;
            return (
              <SlideIn key={row.detail} at={0.15 + i * 0.15}>
                {mark === undefined ? (
                  <Focus at={focusAt}>{attention}</Focus>
                ) : (
                  <Focus at={i === 0 ? unpaid - 0.1 : focusAt} until={i === 0 ? Infinity : unpaid - 0.1}>
                    <Shake at={mark}>
                      <div style={{ position: "relative" }}>
                        <Ring at={mark} color="var(--warning)" />
                        {attention}
                      </div>
                    </Shake>
                  </Focus>
                )}
              </SlideIn>
            );
          })}
        </Card>
      </Settle>
    </Stage>
  );
};
