import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, Check, GuideCard, GuideRow, Pop, Rays, Settle, Shine, SlideIn, Stage, Sticker, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { GUIDE_VALUE, box, head } from "./layout";

const OTHER_MONTHS = [
  { month: "Fevereiro 2026", paidOn: "20/03/2026" },
  { month: "Março 2026", paidOn: "20/04/2026" },
  { month: "Maio 2026", paidOn: "20/06/2026" },
];

export const DarfPaga: React.FC = () => {
  const at = useCue();
  const receita = at("Receita", 0.31);
  const marca = at("marca", 0.46) - 0.05;
  const checksAt = [at("cada", 0.53), at("guia", 0.59), at("paga", 0.65)];
  const dates = at("data", 0.8) - 0.1;
  return (
    <Stage tone="light">
      <WordsIn
        className="big s80"
        style={head}
        words={["Consulta", "a", { text: "Receita", className: "hl" }, "e", "marca", "cada", "guia", { text: "paga", className: "hl" }]}
        at={[at("consulta", 0.19), at("a", 0.29, 1), receita, at("e", 0.42), marca, ...checksAt].map((t) => t - 0.05)}
      />
      <div style={box(160, 340, 660)}>
        <Settle>
          <GuideCard month="Abril 2026" value={GUIDE_VALUE}>
            <Shine at={receita - 0.1} duration={0.9} />
            <Pop at={receita}>
              <Tag>Receita Federal</Tag>
            </Pop>
          </GuideCard>
        </Settle>
        <div style={{ position: "absolute", right: -70, top: -60 }}>
          <Rays at={marca} radius={240} />
          <Sticker at={marca} rotation={7}>
            <Card style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 30px" }}>
              <Check at={marca + 0.1} size={56} />
              <span className="rm-sticker-text">Paga em 20/05/2026</span>
            </Card>
          </Sticker>
        </div>
      </div>
      <div style={box(960, 340, 800, { display: "flex", flexDirection: "column", gap: 22 })}>
        {OTHER_MONTHS.map(({ month, paidOn }, i) => (
          <SlideIn key={month} at={checksAt[0] - 0.3 + i * 0.08} from="right" distance={80}>
            <GuideRow
              month={month}
              value={GUIDE_VALUE}
              status={<Check at={checksAt[i]} size={56} />}
              action={
                <SlideIn at={dates + i * 0.12} from="left" distance={20}>
                  <span className="rm-note">Paga em {paidOn}</span>
                </SlideIn>
              }
            />
          </SlideIn>
        ))}
      </div>
    </Stage>
  );
};
