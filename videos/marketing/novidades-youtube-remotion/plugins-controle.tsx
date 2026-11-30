import React from "react";
import { useCue } from "../../../remotion/reel";
import { Button, ChatBubble, ChatWindow, Check, Cursor, Leave, Pop, Press, Settle, SlideIn, Stage, StepCard, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const STEPS = [
  { text: "Configurações", word: "Configurações", fallback: 0.14 },
  { text: "Assistentes de IA", word: "Assistentes", fallback: 0.24 },
  { text: "Siga o passo a passo", word: "siga", fallback: 0.39 },
];
const CONFIRM = { x: 1130, y: 640 };

export const PluginsControle: React.FC = () => {
  const at = useCue();
  const asks = at("assistente", 0.53);
  const confirm = at("confirmação", 0.68);
  return (
    <Stage tone="surface">
      <Leave at={at("E", 0.51) - 0.2} variant="fade">
        <WordsIn className="big s110" style={head} words={["Para", { text: "conectar", className: "hl" }]} at={[at("Para", 0.01), at("conectar", 0.03)].map((v) => v - 0.05)} />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Sempre", "pede", "sua", { text: "confirmação", className: "hl" }]}
        at={[at("sempre", 0.58), at("pede", 0.63), at("sua", 0.66), confirm].map((v) => v - 0.05)}
      />
      <div style={box(160, 320, 720, { display: "flex", flexDirection: "column", gap: 34 })}>
        {STEPS.map((step, i) => (
          <Pop key={step.text} at={at(step.word, step.fallback) - 0.05} tilt={-6}>
            <StepCard n={i + 1}>{step.text}</StepCard>
          </Pop>
        ))}
      </div>
      <div style={box(980, 300, 800)}>
        <Settle>
          <ChatWindow title="LegalizaObra conectado">
            <SlideIn at={asks}>
              <ChatBubble side="in">Posso enviar a obra Sobrado Ferreira ao eSocial?</ChatBubble>
            </SlideIn>
            <SlideIn at={asks + 0.4} style={{ display: "flex", gap: 20 }}>
              <Press at={confirm}>
                <Button>Confirmar</Button>
              </Press>
              <Button variant="secondary">Cancelar</Button>
            </SlideIn>
            <Pop at={at("antes", 0.76)} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Check at={at("antes", 0.76)} size={52} />
              <Tag>Nada vai ao eSocial sem você</Tag>
            </Pop>
          </ChatWindow>
        </Settle>
      </div>
      <Cursor clicks={[{ at: confirm, ...CONFIRM }]} leaveAt={confirm + 0.5} />
    </Stage>
  );
};
