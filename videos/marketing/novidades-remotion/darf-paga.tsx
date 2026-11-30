import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, Check, GuideCard, GuideRow, Pop, Rays, Settle, Shine, SlideIn, Stage, Sticker, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";

const OTHER_MONTHS = ["Fevereiro 2026", "Março 2026", "Maio 2026"];
const GUIDE_VALUE = "R$ 5.906,40";

export const DarfPaga: React.FC = () => {
  const at = useCue();
  const receita = at("Receita", 0.42);
  const marca = at("marca", 0.61) - 0.05;
  const checksAt = [at("cada", 0.7), at("guia", 0.79), at("paga", 0.86)];
  return (
    <Stage tone="surface">
      <WordsIn
        className="big s80"
        style={head}
        words={["Consulta", "a", { text: "Receita", className: "hl" }, "e", "marca", "cada", "guia", { text: "paga", className: "hl" }]}
        at={[at("consulta", 0.26), at("a", 0.39, 1), receita, at("e", 0.56), marca, ...checksAt].map((t) => t - 0.05)}
      />
      <div style={place(660, { left: 130, right: 130 })}>
        <Settle>
          <GuideCard month="Abril 2026" value={GUIDE_VALUE}>
            <Shine at={receita - 0.1} duration={0.9} />
            <Pop at={receita}>
              <Tag>Receita Federal</Tag>
            </Pop>
          </GuideCard>
        </Settle>
        <div style={{ position: "absolute", right: -40, top: -70 }}>
          <Rays at={marca} radius={240} />
          <Sticker at={marca} rotation={7}>
            <Card style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 30px" }}>
              <Check at={marca + 0.1} size={56} />
              <span className="rm-sticker-text">Paga em 20/05/2026</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <div style={place(1090, { left: 130, right: 130, display: "flex", flexDirection: "column", gap: 20 })}>
        {OTHER_MONTHS.map((month, i) => (
          <SlideIn key={month} at={checksAt[0] - 0.3 + i * 0.08} from="down" distance={60}>
            <GuideRow month={month} value={GUIDE_VALUE} status={<Check at={checksAt[i]} size={56} />} />
          </SlideIn>
        ))}
      </div>
    </Stage>
  );
};
