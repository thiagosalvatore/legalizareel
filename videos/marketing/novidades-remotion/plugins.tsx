import React from "react";
import { useCue } from "../../../remotion/reel";
import { ChatBubble, ChatWindow, Check, Pop, Settle, SlideIn, Stage, TypeIn, WordsIn } from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";

const QUESTION = "Quais obras precisam de mim este mês?";
const ANSWER = [
  { obra: "Residência Andrade", pending: "Guia de junho sem pagamento" },
  { obra: "Sobrado Ferreira", pending: "Ainda não enviada ao eSocial" },
];

export const Plugins: React.FC = () => {
  const at = useCue();
  const asks = at("É", 0.55, 2) - 0.1;
  const answers = at("conversa", 0.7) + 0.25;
  return (
    <Stage tone="brand">
      <WordsIn
        className="big s110"
        style={head}
        words={["No", { text: "Claude", className: "hl" }, "e", "no", { text: "Codex", className: "hl" }]}
        at={[at("no", 0.3), at("Claude", 0.33), at("e", 0.4, 1), at("no", 0.42, 1), at("Codex", 0.44)].map((v) => v - 0.05)}
      />
      <div style={place(640)}>
        <Settle>
          <ChatWindow
            title="LegalizaObra conectado"
            style={{ minHeight: 760 }}
          >
            <Pop at={at("Legaliza", 0.13)} style={{ position: "absolute", right: 34, top: 14 }}>
              <Check at={at("Legaliza", 0.13)} size={44} />
            </Pop>
            <ChatBubble>
              <TypeIn text={QUESTION} at={asks} cps={26} />
            </ChatBubble>
            <div className="rm-answer">
              <SlideIn at={answers}>2 obras precisam de você:</SlideIn>
              {ANSWER.map((row, i) => (
                <SlideIn key={row.obra} at={answers + 0.15 + i * 0.12} className="rm-answer-row">
                  <i className="rm-answer-dot" />
                  <span>
                    <b>{row.obra}</b>
                    <br />
                    {row.pending}
                  </span>
                </SlideIn>
              ))}
            </div>
          </ChatWindow>
        </Settle>
      </div>
    </Stage>
  );
};
