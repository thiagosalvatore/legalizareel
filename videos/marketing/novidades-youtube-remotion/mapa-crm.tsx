import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import {
  Card, Count, CrmCard, CrmColumn, Cursor, Fly, Leave, MapCanvas, Pin, Pop, Press, Settle, SlideIn, Stage, Tag, WordsIn,
  brl, cameraView,
} from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";
import { ADD_BUTTON, MAP, PICKED, PINS, PIN_CARD, zoomView } from "./map";
import { JosePinCard } from "./pin-card";

const ESTIMATED_SAVING = 29653;
const COLUMN = { left: 140, top: 300, width: 640 };

export const MapaCrm: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const clique = at("clique", 0.16) - 0.05;
  const entra = at("entra", 0.33);
  const lands = at("CRM", 0.44);
  const economia = at("economia", 0.65);
  return (
    <Stage tone="brand">
      <Leave at={entra - 0.4} variant="fade">
        <WordsIn className="big s110" style={head} words={[{ text: "Gostou?", className: "hl" }]} at={[at("Gostou", 0.01)]} />
      </Leave>
      <WordsIn className="big s110" style={head} words={["Direto", "no", { text: "CRM", className: "hl" }]} at={[entra, at("seu", 0.39), lands].map((v) => v - 0.05)} />
      <Leave at={entra - 0.3} variant="aside" style={box(MAP.left, MAP.top, MAP.width)}>
        <Settle>
          <MapCanvas width={MAP.width} height={MAP.height} view={cameraView(t, [zoomView(-1, 0)])}>
            {PINS.map((pin, i) => (
              <Pin key={i} at={pin} />
            ))}
            <Pin at={PICKED} big />
          </MapCanvas>
        </Settle>
      </Leave>
      <Leave at={entra} variant="fade" style={box(PIN_CARD.left, PIN_CARD.top, PIN_CARD.width)}>
        <Press at={clique}>
          <JosePinCard added={clique + 0.15} />
        </Press>
      </Leave>
      <SlideIn at={entra - 0.2} from="left" distance={160} style={box(COLUMN.left, COLUMN.top, COLUMN.width)}>
        <CrmColumn title="Prospecção" count={1}>
          <Fly at={lands} from={{ x: 1080, y: 0 }} arc={120}>
            <CrmCard name="Jose Carlos Mendes" place="Castelo · Campinas" economia="Economia ≈ R$ 30 mil" value="210 m²" />
          </Fly>
        </CrmColumn>
      </SlideIn>
      <div style={box(900, 330, 880)}>
        <Pop at={economia - 0.15}>
          <Card className="rm-number">
            <div className="rm-number-label">Economia estimada de INSS</div>
            <div className="big s128">
              ≈ <Count at={economia} to={ESTIMATED_SAVING} duration={0.9} format={brl} />
            </div>
            <Pop at={at("estimada", 0.88) - 0.1}>
              <Tag>estimada nessa obra</Tag>
            </Pop>
          </Card>
        </Pop>
      </div>
      <Cursor clicks={[{ at: clique, ...ADD_BUTTON }]} leaveAt={clique + 0.5} />
    </Stage>
  );
};
