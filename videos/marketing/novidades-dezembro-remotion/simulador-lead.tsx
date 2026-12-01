import React from "react";
import { useCue } from "../../../remotion/reel";
import {
  Button, CardIn, ChatWindow, Cursor, CrmCard, CrmColumn, Field, Fly, Leave, Press, PublicPage, Rays, Settle, Stage, Tag, TypeIn, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { COMPANY, COMPANY_COLOR } from "./facts";
import { head, place } from "./layout";

const LEAD = { name: "Rafael Oliveira", whatsapp: "(11) 98877-6655", obra: "Obra em SP · 120 m²" };
const SEND_BUTTON = { x: 540, y: 1330 };

export const SimuladorLead: React.FC = () => {
  const at = useCue();
  const site = at("site", 0.32);
  const typed = at("deixa", 0.43) - 0.3;
  const whatsapp = at("WhatsApp", 0.5) - 0.15;
  const send = at("cai", 0.67) - 0.25;
  const direto = at("direto", 0.72);
  const crm = at("CRM", 0.88) - 0.05;
  return (
    <Stage tone="light">
      <Leave at={direto - 0.3} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Simula", "no", "seu", { text: "site", className: "hl" }]}
          at={[at("simula", 0.15), at("no", 0.24), at("seu", 0.27, 1), site].map((v) => v - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Direto", "no", "seu", { text: "CRM", className: "hl" }]}
        at={[direto, at("no", 0.79, 1), at("seu", 0.82, 2), crm].map((v) => v - 0.05)}
      />
      <Leave at={direto - 0.1} variant="aside" style={place(520)}>
        <Leave at={direto - 0.15} variant="fade">
          <Settle>
            <ChatWindow title="construtorahorizonte.com.br" className="rm-site">
              <div className="rm-site-nav">
                <b>{COMPANY}</b>
                <span>Obras · Sobre · Contato</span>
              </div>
              <PublicPage color={COMPANY_COLOR} company={COMPANY} title="Falta só o seu contato">
                <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", gap: 22 }}>
                  <Field label="Nome"><TypeIn text={LEAD.name} at={typed} cps={24} caret={false} /></Field>
                  <Field label="WhatsApp"><TypeIn text={LEAD.whatsapp} at={whatsapp} cps={28} caret={false} /></Field>
                </div>
                <Press at={send} style={{ alignSelf: "stretch" }}>
                  <Button style={{ width: "100%", justifyContent: "center", boxSizing: "border-box" }}>Ver o resultado</Button>
                </Press>
              </PublicPage>
            </ChatWindow>
          </Settle>
        </Leave>
      </Leave>
      <div style={place(560)}>
        <CardIn at={direto - 0.15} from="down" distance={500} tilt={0}>
          <CrmColumn title="Prospecção" style={{ minHeight: 760 }}>
            <Fly at={crm} from={{ x: 0, y: 640 }} arc={160}>
              <div style={{ position: "relative" }}>
                <Rays at={crm} radius={320} />
                <CrmCard name={LEAD.name} place={LEAD.obra} badge={<Tag>Origem: simulador</Tag>} />
              </div>
            </Fly>
            <CrmCard name="Mariana Costa Lima" place="Cambuí · Campinas" economia="Economia ≈ R$ 26 mil" />
          </CrmColumn>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: send, ...SEND_BUTTON }]} leaveAt={send + 0.4} />
    </Stage>
  );
};
