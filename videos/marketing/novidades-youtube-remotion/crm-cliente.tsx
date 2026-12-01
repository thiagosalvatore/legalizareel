import React from "react";
import { useCue } from "../../../remotion/reel";
import { Button, Card, CardIn, CrmCard, CrmColumn, Cursor, Leave, Press, Ring, Settle, Shake, Stage, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const LATE_TOGGLE = { x: 270, y: 323 };
const WHATSAPP = { x: 1030, y: 511 };
const QUOTE = { x: 1420, y: 511 };

export const CrmCliente: React.FC = () => {
  const at = useCue();
  const toggle = at("clique", 0.06) - 0.05;
  const late = at("atrasado", 0.27);
  const ficha = at("ficha", 0.43);
  const whatsapp = at("WhatsApp", 0.67) - 0.05;
  const quote = at("gera", 0.81) - 0.05;
  return (
    <Stage tone="surface">
      <Leave at={ficha - 0.3} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Quem", "está", { text: "atrasado", className: "hl-warn" }]}
          at={[at("quem", 0.21), at("está", 0.24), late].map((v) => v - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Na", "ficha", "do", { text: "cliente", className: "hl" }]}
        at={[at("na", 0.41), ficha, at("do", 0.46), at("cliente", 0.48)].map((v) => v - 0.05)}
      />
      <div style={box(140, 280, 620, { display: "flex", flexDirection: "column", gap: 28 })}>
        <Settle>
          <Press at={toggle} style={{ alignSelf: "flex-start", display: "inline-block" }}>
            <Button variant="secondary">Atrasados</Button>
          </Press>
        </Settle>
        <Settle>
          <CrmColumn title="Em contato" className="rm-compact">
            <Leave at={toggle + 0.2} variant="fade">
              <CrmCard name="Juliana Martins" place="1 dia" />
            </Leave>
            <Shake at={late}>
              <div style={{ position: "relative" }}>
                <Ring at={late} color="var(--warning)" />
                <CrmCard name="Paulo Henrique Santos" economia="Economia R$ 31 mil" badge={<Tag tone="warning">Atrasado · 27/11</Tag>} />
              </div>
            </Shake>
          </CrmColumn>
        </Settle>
      </div>
      <div style={box(860, 280, 920)}>
        <CardIn at={ficha - 0.1} from="right">
          <Card className="rm-client">
            <div className="big s64">Paulo Henrique Santos</div>
            <div className="rm-note">(19) 98811-2233 · paulo.santos@email.com</div>
            <div className="rm-client-actions">
              <Press at={whatsapp}>
                <Button>Abrir WhatsApp</Button>
              </Press>
              <Press at={quote}>
                <Button variant="secondary">Gerar orçamento</Button>
              </Press>
            </div>
            <div className="rm-client-stats">
              <div className="rm-stat brand">
                <span>Economia estimada</span>
                <b>R$ 31.065,97</b>
              </div>
              <div className="rm-stat">
                <span>Próximo contato</span>
                <b>27/11/2026</b>
                <Tag tone="warning">Atrasado · 27/11</Tag>
              </div>
            </div>
          </Card>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: toggle, ...LATE_TOGGLE }, { at: whatsapp, ...WHATSAPP }, { at: quote, ...QUOTE }]} leaveAt={quote + 0.4} />
    </Stage>
  );
};
