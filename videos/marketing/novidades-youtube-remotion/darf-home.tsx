import React from "react";
import { useCue } from "../../../remotion/reel";
import { AttentionRow, Button, Card, Cursor, Focus, Highlight, Press, Ring, Settle, SlideIn, Stage, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const OPEN_BUTTON = { x: 1410, y: 500 };

export const DarfHome: React.FC = () => {
  const at = useCue();
  const rowsAt = at("painel", 0.15) + 0.1;
  const junho = at("junho", 0.55) - 0.05;
  const andrade = at("Residência", 0.61);
  const open = at("pagamento", 0.89) + 0.25;
  return (
    <Stage tone="surface">
      <WordsIn
        className="big s96"
        style={head}
        words={["O", "que", "precisa", "de", { text: "você", className: "hl" }]}
        at={[at("o", 0.26, 1), at("que", 0.27), at("precisa", 0.29), at("de", 0.35), at("você", 0.37)].map((t) => t - 0.05)}
      />
      <div style={box(360, 300, 1200)}>
        <Settle>
          <Card className="rm-attention-card">
            <div className="rm-attention-card-head">
              Precisa de você <Tag tone="warning">2</Tag>
            </div>
            <SlideIn at={rowsAt}>
              <div style={{ position: "relative" }}>
                <Ring at={andrade} color="var(--warning)" />
                <AttentionRow
                  obra="Residência Andrade"
                  detail={<>Carlos Andrade · <Highlight at={junho} color="var(--warning)">guia de junho sem pagamento</Highlight></>}
                  action={<Press at={open}><Button>Abrir</Button></Press>}
                />
              </div>
            </SlideIn>
            <SlideIn at={rowsAt + 0.15}>
              <Focus at={andrade}>
                <AttentionRow obra="Sobrado Ferreira" detail="Maria Ferreira · ainda não enviada ao eSocial" action={<Button>Abrir</Button>} />
              </Focus>
            </SlideIn>
          </Card>
        </Settle>
      </div>
      <Cursor clicks={[{ at: open, ...OPEN_BUTTON }]} />
    </Stage>
  );
};
