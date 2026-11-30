import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import { Cursor, Highlight, Hop, MapCanvas, Pin, Pop, Settle, SlideIn, Stage, WordsIn, cameraView } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";
import { MAP, PICKED, PINS, PIN_CARD, zoomView } from "./map";
import { JosePinCard } from "./pin-card";

export const MapaPins: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const dropsAt = at("obras", 0.26) - 0.2;
  const click = at("numa", 0.43) - 0.1;
  const pinOnScreen = { x: MAP.left + PICKED.x, y: MAP.top + PICKED.y };
  return (
    <Stage tone="brand">
      <WordsIn
        className="big s96"
        style={head}
        words={["Onde", "estão", "as", "obras", { text: "novas", className: "hl" }]}
        at={[at("onde", 0.19), at("estão", 0.22), at("as", 0.25), at("obras", 0.26), at("novas", 0.31)].map((v) => v - 0.05)}
      />
      <div style={box(MAP.left, MAP.top, MAP.width)}>
        <Settle>
          <MapCanvas width={MAP.width} height={MAP.height} view={cameraView(t, [zoomView(click + 0.1, 0.9)])}>
            {PINS.map((pin, i) => (
              <SlideIn key={i} at={dropsAt + i * 0.08} from="up" distance={140} duration={0.3}>
                <Hop at={dropsAt + i * 0.08 + 0.3} height={14}>
                  <Pin at={pin} />
                </Hop>
              </SlideIn>
            ))}
            <Pop at={click + 0.05}>
              <Pin at={PICKED} big />
            </Pop>
          </MapCanvas>
        </Settle>
      </div>
      <div style={box(PIN_CARD.left, PIN_CARD.top, PIN_CARD.width)}>
        <Pop at={at("delas", 0.47)} tilt={-6}>
          <JosePinCard
            address={<Highlight at={at("endereço", 0.62) - 0.05}>Rua Presidente Juscelino, 930</Highlight>}
            area={<Highlight at={at("área", 0.74) - 0.05}>210 m²</Highlight>}
          >
            <div className="rm-note" style={{ marginBottom: 18 }}>
              Registrada em <Highlight at={at("data", 0.85) - 0.05}>25/07/2026</Highlight>
            </div>
          </JosePinCard>
        </Pop>
      </div>
      <Cursor clicks={[{ at: click, x: pinOnScreen.x, y: pinOnScreen.y }]} leaveAt={click + 0.5} />
    </Stage>
  );
};
