import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, ChatBubble, Check, Leave, Pop, Rays, Settle, Stage, Sticker, Strike, WordsIn } from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";

const NAGS = ["Já pagou a guia?", "E aí?", "Pagou??"];

export const Hook: React.FC = () => {
  const at = useCue();
  const nagAt = [0, at("DARF", 0.33) + 0.1, at("Agora", 0.48) - 0.05];
  const struck = at("não", 0.63) - 0.05;
  const tossed = at("precisa", 0.67) + 0.15;
  const paid = at("perguntar", 0.8) - 0.05;
  return (
    <Stage tone="deep">
      <WordsIn
        className="big s110"
        style={head}
        words={["Seu", "cliente", "pagou", "a", "guia", { text: "DARF?", className: "hl" }]}
        at={[at("Seu", 0.03), at("cliente", 0.07), at("pagou", 0.17), at("a", 0.25), at("guia", 0.27), at("DARF", 0.33)].map((t) => t - 0.05)}
      />
      <div style={place(760, { display: "flex", flexDirection: "column", gap: 34 })}>
        {NAGS.map((text, i) => {
          const bubble = (
            <Leave at={tossed + i * 0.08} variant="fly">
              <ChatBubble meta="Visto">
                <Strike at={struck + i * 0.06} color="var(--mint-2)">
                  {text}
                </Strike>
              </ChatBubble>
            </Leave>
          );
          return i === 0 ? <Settle key={text}>{bubble}</Settle> : <Pop key={text} at={nagAt[i]} tilt={8}>{bubble}</Pop>;
        })}
      </div>
      <div style={place(1060, { display: "flex", justifyContent: "center" })}>
        <div style={{ position: "relative" }}>
          <Rays at={paid} color="var(--mint-2)" radius={300} />
          <Sticker at={paid} rotation={-4}>
            <Card style={{ display: "flex", alignItems: "center", gap: 28, padding: "34px 46px" }}>
              <Check at={paid + 0.1} size={84} />
              <span className="big s80">Paga em 20/05/2026</span>
            </Card>
          </Sticker>
        </div>
      </div>
    </Stage>
  );
};
