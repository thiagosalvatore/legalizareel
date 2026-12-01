import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, CardIn, Check, Checkbox, Cursor, Field, GuideRow, Highlight, Settle, SlideIn, Stage, Strike, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const CHECKBOX = { x: 246, y: 560 };
const DECAYED_ROWS = ["Outubro 2020", "Novembro 2020"];

export const DecadenciaObra: React.FC = () => {
  const at = useCue();
  const caixa = at("caixa", 0.1) - 0.05;
  const aplicada = at("aplicada", 0.54) - 0.05;
  const rowsAt = at("mostra", 0.4);
  const geram = at("geram", 0.86) - 0.05;
  return (
    <Stage tone="light">
      <WordsIn
        className="big s96"
        style={head}
        words={["No", "cadastro", "da", { text: "obra", className: "hl" }]}
        at={[at("no", 0.17), at("cadastro", 0.19), at("da", 0.26), at("obra", 0.27)].map((v) => v - 0.05)}
      />
      <Settle style={box(140, 300, 760)}>
        <Card style={{ display: "flex", flexDirection: "column", gap: 28, padding: 40 }}>
          <Field label="Início da obra">06/2020</Field>
          <Checkbox label="Aplicar decadência" checkedAt={caixa}>
            Os meses até Novembro 2020 têm mais de 5 anos e saem do cálculo.
          </Checkbox>
        </Card>
      </Settle>
      <div style={box(1000, 300, 780)}>
        <CardIn at={at("mostra", 0.4) - 0.2} from="right">
          <Card style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22, padding: 40 }}>
            <span className="rm-number-label">Parâmetros da obra</span>
            <Tag tone="mint" style={{ fontSize: 38 }}>
              Decadência: <Highlight at={aplicada} color="var(--white)">Aplicada</Highlight>
            </Tag>
            {DECAYED_ROWS.map((month, i) => (
              <SlideIn key={month} at={rowsAt + i * 0.12} style={{ alignSelf: "stretch" }}>
                <GuideRow month={<Strike at={geram + i * 0.08} color="var(--warning)">{month}</Strike>} value="Sem guia" status={<Tag tone="warning">—</Tag>} />
              </SlideIn>
            ))}
            <SlideIn at={rowsAt + 0.24} style={{ alignSelf: "stretch" }}>
              <GuideRow month="Dezembro 2020" value="Entra no cálculo" status={<Check at={-1} size={52} />} />
            </SlideIn>
          </Card>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: caixa, ...CHECKBOX }]} leaveAt={caixa + 0.6} />
    </Stage>
  );
};
