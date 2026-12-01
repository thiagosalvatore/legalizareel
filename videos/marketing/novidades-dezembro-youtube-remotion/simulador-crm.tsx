import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, CardIn, CrmCard, CrmColumn, Fly, Highlight, Rays, Stage, Sticker, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { brlCents } from "../novidades-dezembro-remotion/facts";
import { box, head } from "./layout";
import { LEAD } from "./lead";

export const SimuladorCrm: React.FC = () => {
  const at = useCue();
  const email = at("e-mail", 0.15) - 0.05;
  const entra = at("entra", 0.26);
  const prospeccao = at("Prospecção", 0.5) - 0.05;
  const origem = at("origem", 0.67) - 0.05;
  const economia = at("economia", 0.78) - 0.05;
  return (
    <Stage tone="light">
      <WordsIn
        className="big s96"
        style={head}
        words={["Direto", "no", "seu", { text: "CRM", className: "hl" }]}
        at={[entra, at("no", 0.31), at("seu", 0.32), at("CRM", 0.37)].map((v) => v - 0.05)}
      />
      <div style={box(140, 330, 500)}>
        <Sticker at={email} rotation={-4}>
          <Card style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14, padding: "30px 36px" }}>
            <Tag tone="teal">E-mail</Tag>
            <span className="big s56">{LEAD.name}</span>
            <span className="rm-note">{LEAD.obra}</span>
          </Card>
        </Sticker>
      </div>
      <div style={box(720, 280, 520)}>
        <CardIn at={entra - 0.2} from="down" distance={300} tilt={0}>
          <CrmColumn title="Prospecção" style={{ minHeight: 640 }}>
            <Fly at={prospeccao} from={{ x: -560, y: 60 }} arc={160}>
              <div style={{ position: "relative" }}>
                <Rays at={prospeccao} radius={300} />
                <CrmCard name={LEAD.name} place={LEAD.obra} badge={<Tag><Highlight at={origem} color="var(--white)">Origem: simulador</Highlight></Tag>} />
              </div>
            </Fly>
            <CrmCard name="Mariana Costa Lima" place="Cambuí · Campinas" economia="Economia ≈ R$ 26 mil" />
          </CrmColumn>
        </CardIn>
      </div>
      <div style={box(1320, 330, 460)}>
        <CardIn at={origem - 0.2} from="right">
          <Card className="rm-sheet" style={{ gap: 18, padding: 36 }}>
            <div className="big s56">Origem: simulador</div>
            <span className="rm-note">{LEAD.obra}</span>
            <p className="rm-sheet-text">
              <Highlight at={economia}>Viu no simulador uma economia de {brlCents(LEAD.savings)}</Highlight>
            </p>
          </Card>
        </CardIn>
      </div>
    </Stage>
  );
};
