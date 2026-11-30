import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, Check, Pop, Settle, Stage, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const ITEMS = [
  { text: "Guia conferida", word: "Guia", fallback: 0.01 },
  { text: "Obras novas no mapa", word: "obras", fallback: 0.19 },
  { text: "Clientes no CRM", word: "clientes", fallback: 0.43 },
  { text: "Tudo numa conversa", word: "tudo", fallback: 0.74 },
];

export const Resumo: React.FC = () => {
  const at = useCue();
  return (
    <Stage tone="deep">
      <Settle style={head}>
        <WordsIn className="big s110" words={["Quatro", { text: "novidades", className: "hl" }]} at={[-1, -1]} />
      </Settle>
      <div style={box(100, 400, 1720, { display: "flex", gap: 40 })}>
        {ITEMS.map((item) => {
          const said = at(item.word, item.fallback) - 0.05;
          return (
            <Pop key={item.text} at={said} tilt={-8} style={{ flex: 1 }}>
              <Card className="rm-feature">
                <Check at={said + 0.1} size={84} />
                <div className="big s64">{item.text}</div>
              </Card>
            </Pop>
          );
        })}
      </div>
    </Stage>
  );
};
