import React from "react";
import { useCue } from "../../../remotion/reel";
import {
  Button, Card, Check, CardIn, Cursor, Focus, GuideRow, Highlight, Leave, Press, Rays, Ring, Settle, Shake, Slam, Stage,
  Sticker, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";

const PAID_MONTHS = ["Fevereiro 2026", "Março 2026", "Abril 2026", "Maio 2026"];
const GUIDE_VALUE = "R$ 5.906,40";
const ROW_BUTTON = { x: 800, y: 1218 };
const SHEET_BUTTON = { x: 740, y: 1000 };

export const DarfNova: React.FC = () => {
  const at = useCue();
  const venceu = at("Venceu", 0.02) - 0.05;
  const seen = at("vê", 0.29);
  const gera = at("gera", 0.47);
  const sheetIn = at("nova", 0.52) - 0.1;
  const clique = at("clique", 0.9);
  return (
    <Stage tone="light">
      <Leave at={gera - 0.3} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Venceu", "sem", { text: "pagamento?", className: "hl-warn" }]}
          at={[venceu, at("sem", 0.1), at("pagamento", 0.12)].map((t) => t - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Nova", "guia,", "em", "um", { text: "clique", className: "hl" }]}
        at={[at("nova", 0.52), at("guia", 0.57), at("em", 0.86), at("um", 0.88), clique].map((t) => t - 0.05)}
      />
      <Focus at={sheetIn} style={place(580, { display: "flex", flexDirection: "column", gap: 18 })}>
        <Focus at={seen} until={sheetIn} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {PAID_MONTHS.map((month) => (
            <Settle key={month}>
              <GuideRow month={month} value={GUIDE_VALUE} status={<Check at={-1} size={52} />} />
            </Settle>
          ))}
        </Focus>
        <Shake at={at("pagamento", 0.12)}>
          <Slam at={venceu}>
            <div style={{ position: "relative" }}>
              <Ring at={seen} color="var(--warning)" />
              <GuideRow
                tone="warning"
                month="Junho 2026"
                value={GUIDE_VALUE}
                status={<Tag tone="warning">!</Tag>}
                action={
                  <span style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <span className="rm-note">
                      <Highlight at={seen} color="var(--warning)">Pagamento não encontrado</Highlight>
                    </span>
                    <Press at={gera} style={{ marginLeft: "auto" }}>
                      <Button>Gerar nova guia</Button>
                    </Press>
                  </span>
                }
              />
            </div>
          </Slam>
        </Shake>
      </Focus>
      <div style={place(640)}>
        <CardIn at={sheetIn} from="right">
          <Card className="rm-sheet">
            <div className="big s64">Gerar nova guia</div>
            <p className="rm-sheet-text">
              A guia de <b>Junho 2026</b> venceu. A nova guia substitui a anterior e sai com{" "}
              <Highlight at={at("multa", 0.7) - 0.05}>multa</Highlight> e <Highlight at={at("juros", 0.77) - 0.05}>juros</Highlight>.
            </p>
            <div className="rm-sheet-actions">
              <Button variant="secondary">Cancelar</Button>
              <Press at={clique}>
                <Button>Gerar nova guia</Button>
              </Press>
            </div>
          </Card>
        </CardIn>
      </div>
      <div style={place(1260, { display: "flex", justifyContent: "center" })}>
        <div style={{ position: "relative" }}>
          <Rays at={clique + 0.15} radius={260} />
          <Sticker at={clique + 0.15} rotation={-5}>
            <Card style={{ display: "flex", alignItems: "center", gap: 22, padding: "26px 38px" }}>
              <Check at={clique + 0.25} size={64} />
              <span className="rm-sticker-text">Nova guia gerada</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <Cursor clicks={[{ at: gera, ...ROW_BUTTON }, { at: clique, ...SHEET_BUTTON }]} />
    </Stage>
  );
};
