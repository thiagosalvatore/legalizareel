import React from "react";
import { useCue } from "../../../remotion/reel";
import { ChatBubble, ChatWindow, Check, Pop, Settle, SlideIn, Stage, TypeIn, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box } from "./layout";

const QUESTION = "Quais obras precisam de mim este mês?";
const ANSWER = [
  { obra: "Residência Andrade", pending: "Guia de junho sem pagamento" },
  { obra: "Sobrado Ferreira", pending: "Ainda não enviada ao eSocial" },
];

export const Plugins: React.FC = () => {
  const at = useCue();
  const asks = at("Você", 0.44) - 0.1;
  const answers = at("responde", 0.74);
  return (
    <Stage tone="brand">
      <WordsIn
        className="big s128"
        style={box(140, 300, 760)}
        words={["No", { text: "Claude", className: "hl" }, "e", "no", { text: "Codex", className: "hl" }]}
        at={[at("no", 0.25), at("Claude", 0.27), at("e", 0.33, 1), at("no", 0.34, 1), at("Codex", 0.36)].map((v) => v - 0.05)}
      />
      <WordsIn
        className="sub"
        style={box(140, 640, 760, { fontSize: 56 })}
        variant="rise"
        words={["Pergunte", "numa", "conversa"]}
        at={[at("pergunta", 0.49), at("numa", 0.53), at("conversa", 0.56)].map((v) => v - 0.05)}
      />
      <div style={box(980, 210, 800)}>
        <Settle>
          <ChatWindow title="LegalizaObra conectado" style={{ minHeight: 740 }}>
            <Pop at={at("Legaliza", 0.08)} style={{ position: "absolute", right: 34, top: 14 }}>
              <Check at={at("Legaliza", 0.08)} size={44} />
            </Pop>
            <ChatBubble>
              <TypeIn text={QUESTION} at={asks} cps={26} />
            </ChatBubble>
            <div className="rm-answer">
              <SlideIn at={answers}>2 obras precisam de você:</SlideIn>
              {ANSWER.map((row, i) => (
                <SlideIn key={row.obra} at={answers + 0.2 + i * 0.25} className="rm-answer-row">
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
