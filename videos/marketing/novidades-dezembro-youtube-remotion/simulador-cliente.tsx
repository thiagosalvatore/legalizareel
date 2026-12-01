import React from "react";
import { useCue } from "../../../remotion/reel";
import { Button, Card, CardIn, Checkbox, Count, Cursor, Field, Press, PublicPage, Rays, Settle, Stage, TypeIn, WordsIn } from "../../../themes/legalizaobra-remotion";
import { COMPANY, COMPANY_COLOR, brlCents } from "../novidades-dezembro-remotion/facts";
import { box, head } from "./layout";
import { LEAD } from "./lead";

const PANEL_WIDTH = 520;
const PANEL_LEFTS = [140, 700, 1260];
const PANEL_TOP = 270;
const CONTINUE_BUTTON = { x: 400, y: 850 };
const RESULT_BUTTON = { x: 960, y: 960 };

const panelBox = (index: number) => box(PANEL_LEFTS[index], PANEL_TOP, PANEL_WIDTH);

const Panel: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Card style={{ overflow: "hidden" }}>
    <PublicPage className="compact" color={COMPANY_COLOR} company={COMPANY} title={title}>
      {children}
    </PublicPage>
  </Card>
);

const stretch: React.CSSProperties = { alignSelf: "stretch", display: "flex", flexDirection: "column", gap: 18 };

export const SimuladorCliente: React.FC = () => {
  const at = useCue();
  const depois = at("depois", 0.3) - 0.1;
  const send = at("só", 0.62) - 0.1;
  const economia = at("economia", 0.78) - 0.05;
  return (
    <Stage tone="surface">
      <WordsIn
        className="big s96"
        style={head}
        words={["A obra", "→", "o contato", "→", { text: "a economia", className: "hl" }]}
        at={[at("obra", 0.21), depois, at("nome", 0.37), send, economia].map((v) => v - 0.05)}
      />
      <Settle style={panelBox(0)}>
        <Panel title="Simule o INSS da sua obra">
          <div style={stretch}>
            <Field label="Estado">São Paulo</Field>
            <Field label="Área da obra">{LEAD.area}</Field>
          </div>
          <Press at={depois} style={{ alignSelf: "stretch" }}>
            <Button style={{ width: "100%", boxSizing: "border-box", justifyContent: "center" }}>Continuar</Button>
          </Press>
        </Panel>
      </Settle>
      <CardIn at={depois + 0.1} from="right" style={panelBox(1)}>
        <Panel title="Falta só o seu contato">
          <div style={stretch}>
            <Field label="Nome"><TypeIn text={LEAD.name} at={at("nome", 0.37) - 0.1} cps={26} caret={false} /></Field>
            <Field label="WhatsApp"><TypeIn text={LEAD.whatsapp} at={at("WhatsApp", 0.47) - 0.1} cps={30} caret={false} /></Field>
            <Checkbox label={`Autorizo ${COMPANY} a entrar em contato comigo`} checkedAt={at("WhatsApp", 0.47) + 0.6} />
          </div>
          <Press at={send} style={{ alignSelf: "stretch" }}>
            <Button style={{ width: "100%", boxSizing: "border-box", justifyContent: "center" }}>Ver o resultado</Button>
          </Press>
        </Panel>
      </CardIn>
      <CardIn at={at("vê", 0.73) - 0.2} from="right" style={panelBox(2)}>
        <Panel title="Simule o INSS da sua obra">
          <div className="rm-public-result" style={{ position: "relative" }}>
            <span>Economia estimada com aferição indireta</span>
            <b><Count at={economia} to={LEAD.savings} duration={0.6} format={brlCents} /></b>
            <Rays at={economia + 0.35} color="var(--white)" radius={220} />
          </div>
          <div style={stretch}>
            <Field label="INSS na contabilidade tradicional">{brlCents(LEAD.inssTraditional)}</Field>
            <Field label="INSS com aferição indireta">{brlCents(LEAD.inssOptimized)}</Field>
          </div>
        </Panel>
      </CardIn>
      <Cursor clicks={[{ at: depois, ...CONTINUE_BUTTON }, { at: send, ...RESULT_BUTTON }]} leaveAt={send + 0.5} />
    </Stage>
  );
};
