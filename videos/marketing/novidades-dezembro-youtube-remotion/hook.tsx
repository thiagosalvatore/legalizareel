import React from "react";
import { useCue } from "../../../remotion/reel";
import { Count, Rays, Settle, Slam, Stage, Strike, WordsIn } from "../../../themes/legalizaobra-remotion";
import { INSS_WITH, INSS_WITHOUT, brlCents } from "../novidades-dezembro-remotion/facts";
import { box } from "./layout";

export const Hook: React.FC = () => {
  const at = useCue();
  const counted = at("quarenta", 0.42);
  const struck = at("Agora", 0.77) + 0.1;
  const half = at("metade", 0.89) - 0.05;
  return (
    <Stage tone="deep">
      <WordsIn
        className="big s150"
        style={box(140, 330, 760)}
        words={["Essa", "obra", "de", { text: "2020", className: "hl" }]}
        at={[at("Essa", 0.03), at("obra", 0.08), at("de", 0.11), at("2020", 0.15)].map((t) => t - 0.05)}
      />
      <Settle style={box(1000, 260, 800, { display: "flex", flexDirection: "column", alignItems: "center", gap: 16 })}>
        <div className="sub">INSS nessa obra</div>
        <div className="big s128">
          <Strike at={struck} color="var(--mint-2)">
            <Count at={0.3} to={INSS_WITHOUT} duration={counted - 0.3} format={brlCents} />
          </Strike>
        </div>
      </Settle>
      <div style={box(1000, 590, 800, { display: "flex", flexDirection: "column", alignItems: "center", gap: 20 })}>
        <div style={{ position: "relative" }}>
          <Rays at={half} color="var(--mint-2)" radius={360} />
          <Slam at={half} scale={1.8}>
            <div className="big s150 hl">{brlCents(INSS_WITH)}</div>
          </Slam>
        </div>
        <Slam at={half + 0.25} scale={1.4} tilt={4}>
          <div className="big s80">a metade</div>
        </Slam>
      </div>
    </Stage>
  );
};
