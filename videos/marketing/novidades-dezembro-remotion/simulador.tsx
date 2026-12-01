import React from "react";
import { useCue } from "../../../remotion/reel";
import { ease, ramp, useTime } from "../../../remotion/time";
import { Button, ColorField, Card, Field, Highlight, Pop, PublicPage, Settle, Stage, Sticker, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { COMPANY, COMPANY_COLOR, COMPANY_HEX, SIMULATOR_URL } from "./facts";
import { head, place } from "./layout";

const PAGE_TOP = 680;
const WAVE_ORIGIN = { x: 760, y: 820 };
const WAVE_RADIUS = 1400;

const Page: React.FC<{ color: string; nome: number; link: number }> = ({ color, nome, link }) => (
  <PublicPage
    color={color}
    url={<Highlight at={link}>{SIMULATOR_URL}</Highlight>}
    company={<Highlight at={nome}>{COMPANY}</Highlight>}
  >
    <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", gap: 22 }}>
      <Field label="Estado">São Paulo</Field>
      <Field label="Área da obra">120 m²</Field>
    </div>
    <Button style={{ alignSelf: "stretch", justifyContent: "center" }}>Continuar</Button>
  </PublicPage>
);

export const Simulador: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const nome = at("nome", 0.54) - 0.05;
  const link = at("link", 0.7) - 0.05;
  const suas = at("suas", 0.83) - 0.1;
  const cores = at("cores", 0.88);
  const wave = ramp(t, cores - 0.05, cores + 0.55, ease.out) * WAVE_RADIUS;
  const tags = [
    { text: "seu nome", at: nome },
    { text: "seu link", at: link },
    { text: "suas cores", at: cores - 0.05 },
  ];
  return (
    <Stage tone="surface">
      <WordsIn
        className="big s96"
        style={head}
        words={["Um", { text: "simulador", className: "hl" }, "de", "INSS"]}
        at={[at("um", 0.15), at("simulador", 0.17), at("de", 0.28), at("INSS", 0.32)].map((v) => v - 0.05)}
      />
      <div style={place(540, { display: "flex", justifyContent: "center", gap: 18 })}>
        {tags.map((tag, i) => (
          <Pop key={tag.text} at={tag.at} tilt={i % 2 ? 8 : -8}>
            <Tag tone={i === 2 ? "teal" : "mint"} style={{ fontSize: 36 }}>{tag.text}</Tag>
          </Pop>
        ))}
      </div>
      <Settle style={place(PAGE_TOP)}>
        <div style={{ position: "relative" }}>
          <Page color="var(--teal)" nome={nome} link={link} />
          <div style={{ position: "absolute", inset: 0, clipPath: `circle(${wave}px at ${WAVE_ORIGIN.x}px ${WAVE_ORIGIN.y}px)` }}>
            <Page color={COMPANY_COLOR} nome={nome} link={link} />
          </div>
        </div>
      </Settle>
      <div style={place(PAGE_TOP + WAVE_ORIGIN.y - 60, { left: 470, right: 60 })}>
        <Sticker at={suas} rotation={4}>
          <Card style={{ padding: "26px 30px" }}>
            <ColorField label="Cor principal" color={COMPANY_COLOR} hex={COMPANY_HEX} />
          </Card>
        </Sticker>
      </div>
    </Stage>
  );
};
