import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, CardIn, Checkbox, Cursor, Field, Highlight, Leave, Rays, Slam, Settle, Stage, Strike, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { DECAYED_NOTE, INSS_WITH, INSS_WITHOUT, brlCents } from "../novidades-dezembro-remotion/facts";
import { box, head } from "./layout";

const CHECKBOX = { x: 246, y: 682 };
const fieldRow: React.CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 };

export const DecadenciaResultado: React.FC = () => {
  const at = useCue();
  const marcar = at("Aplicar", 0.05) - 0.05;
  const seis = at("seis", 0.3) - 0.05;
  const cai = at("cai", 0.54) - 0.05;
  const vinte = at("vinte", 0.65) - 0.05;
  const mas = at("Mas", 0.71) - 0.2;
  return (
    <Stage tone="surface">
      <Leave at={seis - 0.3} variant="fade">
        <WordsIn className="big s96" style={head} words={["Aplicar", { text: "decadência", className: "hl" }]} at={[marcar, at("decadência", 0.08)]} />
      </Leave>
      <Leave at={mas} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={[{ text: "Seis meses", className: "hl" }, "saem", "do", "cálculo"]}
          at={[seis, at("saem", 0.36), at("do", 0.38), at("cálculo", 0.39)].map((v) => v - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Guarde", "os", { text: "documentos", className: "hl-warn" }]}
        at={[at("guarde", 0.73), at("os", 0.75), at("documentos", 0.76)].map((v) => v - 0.05)}
      />
      <Settle style={box(140, 300, 780)}>
        <Card style={{ display: "flex", flexDirection: "column", gap: 28, padding: 40 }}>
          <div style={fieldRow}>
            <Field label="Início da obra">06/2020</Field>
            <Field label="Fim da obra">05/2021</Field>
          </div>
          <div style={fieldRow}>
            <Field label="Estado">São Paulo</Field>
            <Field label="Área">120 m²</Field>
          </div>
          <Checkbox label="Aplicar decadência" checkedAt={marcar}>
            Os meses até Novembro 2020 têm mais de 5 anos e saem do cálculo. A Receita pode pedir{" "}
            <Highlight at={at("documentos", 0.76) - 0.05} color="var(--warning)">documentos da época</Highlight> que provem quando a obra foi feita.
          </Checkbox>
        </Card>
      </Settle>
      <div style={box(1020, 300, 760)}>
        <CardIn at={at("Nessa", 0.21) - 0.1} from="right">
          <Card className="rm-number">
            <span className="rm-number-label">INSS nessa obra</span>
            <span className="big s96">
              <Strike at={cai}>{brlCents(INSS_WITHOUT)}</Strike>
            </span>
            <div style={{ position: "relative" }}>
              <Rays at={vinte} radius={340} />
              <Slam at={vinte} scale={1.7}>
                <span className="big s128 hl">{brlCents(INSS_WITH)}</span>
              </Slam>
            </div>
            <p className="rm-sheet-text">
              <b>Decadência:</b> <Highlight at={seis}>{DECAYED_NOTE}</Highlight>.
            </p>
            <Tag tone="mint">Parâmetros usados · Decadência: Aplicada</Tag>
          </Card>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: marcar, ...CHECKBOX }]} leaveAt={marcar + 0.6} />
    </Stage>
  );
};
