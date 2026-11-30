import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, Check, CrmCard, Hop, Pop, Rays, Settle, Slam, Stage, Swap, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const Rule: React.FC<{ top: number; doc: string; docTitle: string; docAt: number; arrowAt: number; name: string; stages: [string, string]; movesAt: number; done?: boolean }> = ({
  top,
  doc,
  docTitle,
  docAt,
  arrowAt,
  name,
  stages,
  movesAt,
  done = false,
}) => (
  <>
    <div style={box(220, top, 520)}>
      <Slam at={docAt}>
        <Card className="rm-doc">
          <Tag tone="teal">{doc}</Tag>
          <div className="rm-guide-month" style={{ fontSize: 56 }}>{docTitle}</div>
        </Card>
      </Slam>
    </div>
    <div style={box(820, top + 60, 120, { textAlign: "center" })}>
      <Pop at={arrowAt}>
        <span className="big s110">→</span>
      </Pop>
    </div>
    <div style={box(1040, top, 600)}>
      <Settle>
        <Hop at={movesAt} height={50}>
          <div style={{ position: "relative" }}>
            <Rays at={movesAt + 0.35} radius={320} />
            <CrmCard
              name={name}
              badge={
                <Tag tone="teal">
                  <Swap at={[movesAt]} values={stages} />
                </Tag>
              }
            >
              {done && <span style={{ position: "absolute", right: 24, top: 24 }}><Check at={movesAt + 0.2} size={56} /></span>}
            </CrmCard>
          </div>
        </Hop>
      </Settle>
    </div>
  </>
);

export const CrmAuto: React.FC = () => {
  const at = useCue();
  return (
    <Stage tone="light">
      <WordsIn
        className="big s96"
        style={head}
        words={["Os", "cards", "andam", { text: "sozinhos", className: "hl" }]}
        at={[at("muitos", 0.04), at("cards", 0.09), at("andam", 0.13), at("sozinhos", 0.17)].map((v) => v - 0.05)}
      />
      <Rule top={330} doc="Orçamento criado" docTitle="Orçamento" docAt={at("Criou", 0.27) - 0.05} arrowAt={at("vai", 0.48, 0)} name="Juliana Martins" stages={["Em contato", "Orçamento enviado"]} movesAt={at("Orçamento", 0.55, 1) - 0.05} />
      <Rule top={660} doc="Contrato assinado" docTitle="Contrato" docAt={at("Contrato", 0.71) - 0.05} arrowAt={at("Vai", 0.86, 1)} name="Construtora Alto Padrão" stages={["Negociação", "Fechado"]} movesAt={at("Fechado", 0.91) - 0.05} done />
    </Stage>
  );
};
