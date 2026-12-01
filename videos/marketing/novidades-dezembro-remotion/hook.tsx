import React from "react";
import { useCue } from "../../../remotion/reel";
import { Count, Rays, Settle, Slam, Stage, Strike, WordsIn } from "../../../themes/legalizaobra-remotion";
import { INSS_WITH, INSS_WITHOUT, brlCents } from "./facts";
import { head, place } from "./layout";

export const Hook: React.FC = () => {
  const at = useCue();
  const counted = at("quarenta", 0.4);
  const struck = at("Agora", 0.72) + 0.1;
  const half = at("metade", 0.85) - 0.05;
  return (
    <Stage tone="deep">
      <WordsIn
        className="big s110"
        style={head}
        words={["Essa", "obra", "de", { text: "2020", className: "hl" }]}
        at={[at("Essa", 0.03), at("obra", 0.06), at("de", 0.12), at("2020", 0.15)].map((t) => t - 0.05)}
      />
      <Settle style={place(720, { display: "flex", flexDirection: "column", alignItems: "center", gap: 20 })}>
        <div className="sub">INSS nessa obra</div>
        <div className="big s128">
          <Strike at={struck} color="var(--mint-2)">
            <Count at={0.3} to={INSS_WITHOUT} duration={counted - 0.3} format={brlCents} />
          </Strike>
        </div>
      </Settle>
      <div style={place(1080, { display: "flex", flexDirection: "column", alignItems: "center", gap: 24 })}>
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
