import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import {
  Button, CrmCard, CrmColumn, Cursor, Fly, Highlight, Leave, MapCanvas, Pin, PinCard, Pop, Press, Settle, SlideIn, Stage,
  Swap, Tag, WordsIn, brl, cameraView, Count,
} from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";
import { MAP, PICKED, PINS, zoomedOn } from "./map";

const FRAME_HEIGHT = 440;
const ADD_BUTTON = { x: 420, y: 935 };
const ESTIMATED_SAVING = 29653;

export const MapaCrm: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const clique = at("clique", 0.21) - 0.05;
  const entra = at("entra", 0.37);
  const lands = at("CRM", 0.49);
  const economia = at("economia", 0.65);
  return (
    <Stage tone="brand">
      <Leave at={entra - 0.4} variant="fade">
        <WordsIn className="big s110" style={head} words={["Achou", { text: "uma?", className: "hl" }]} at={[at("Achou", 0.02), at("uma", 0.09)].map((v) => v - 0.05)} />
      </Leave>
      <WordsIn className="big s110" style={head} words={["Direto", "no", { text: "CRM", className: "hl" }]} at={[entra, at("seu", 0.44), lands].map((v) => v - 0.05)} />
      <div style={place(MAP.top - 40)}>
        <Settle>
          <MapCanvas width={MAP.width} height={FRAME_HEIGHT} view={cameraView(t, [zoomedOn(PICKED, FRAME_HEIGHT, -1, 0)])}>
            {PINS.map((pin, i) => (
              <Pin key={i} at={pin} />
            ))}
            <Pin at={PICKED} big />
          </MapCanvas>
        </Settle>
      </div>
      <Leave at={entra} variant="fade" style={place(640, { left: 200, right: 200 })}>
        <Pop at={at("Achou", 0.02) + 0.1}>
          <PinCard address="Rua Presidente Juscelino, 930" place="Castelo · Campinas" owner="Jose Carlos Mendes" area="210 m²">
            <Press at={clique}>
              <Button variant="secondary">
                <Swap at={[clique + 0.15]} values={["Adicionar ao CRM", "Adicionado ✓"]} />
              </Button>
            </Press>
          </PinCard>
        </Pop>
      </Leave>
      <SlideIn at={entra - 0.5} from="down" distance={160} style={place(1080)}>
        <CrmColumn title="Prospecção" count={1}>
          <Fly at={lands} from={{ x: 0, y: -380 }} arc={80}>
            <Pop at={entra - 0.05} from={0.9} tilt={0}>
              <CrmCard
                name="Jose Carlos Mendes"
                place="Castelo · Campinas"
                economia={
                  <Highlight at={economia}>
                    Economia ≈ <Count at={economia} to={ESTIMATED_SAVING} duration={0.9} format={brl} />
                  </Highlight>
                }
                badge={
                  <Pop at={at("estimada", 0.9) - 0.1}>
                    <Tag>estimada</Tag>
                  </Pop>
                }
                value="210 m²"
              />
            </Pop>
          </Fly>
        </CrmColumn>
      </SlideIn>
      <Cursor clicks={[{ at: clique, ...ADD_BUTTON }]} leaveAt={clique + 0.5} />
    </Stage>
  );
};
