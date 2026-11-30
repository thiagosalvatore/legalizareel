import React from "react";
import { useCue } from "../../../remotion/reel";
import { useTime } from "../../../remotion/time";
import { Hop, Leave, MapCanvas, Pin, Pop, Settle, SlideIn, Stage, Tag, WordsIn, cameraView } from "../../../themes/legalizaobra-remotion";
import { head, place } from "./layout";
import { MAP, PICKED, PINS, zoomedOn } from "./map";

export const Mapa: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const dropsAt = at("novas", 0.56) - 0.35;
  const dive = at("sua", 0.89) - 0.25;
  return (
    <Stage tone="brand">
      <Leave at={at("obras", 0.5, 1) - 0.3} variant="fade">
        <WordsIn className="big s110" style={head} words={["Procurando", { text: "clientes?", className: "hl" }]} at={[at("Procurando", 0.02), at("clientes", 0.11)].map((v) => v - 0.05)} />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Obras", { text: "novas", className: "hl" }, "na", "sua", { text: "cidade", className: "hl" }]}
        at={[at("obras", 0.5, 1), at("novas", 0.56), at("na", 0.87, 1), at("sua", 0.89), at("cidade", 0.93)].map((v) => v - 0.05)}
      />
      <div style={place(MAP.top)}>
        <Settle>
          <MapCanvas
            width={MAP.width}
            height={MAP.height}
            view={cameraView(t, [zoomedOn(PICKED, MAP.height, dive, 0.9)])}
            overlay={
              <>
                <Pop at={at("mapa", 0.26)} style={{ position: "absolute", left: 28, top: 28 }}>
                  <Tag tone="teal">Mapa de obras</Tag>
                </Pop>
                <Pop at={at("Receita", 0.75)} style={{ position: "absolute", left: 28, bottom: 28 }}>
                  <Tag>Dados abertos do CNO · Receita Federal</Tag>
                </Pop>
              </>
            }
          >
            {PINS.map((pin, i) => (
              <SlideIn key={i} at={dropsAt + i * 0.09} from="up" distance={140} duration={0.3}>
                <Hop at={dropsAt + i * 0.09 + 0.3} height={14}>
                  <Pin at={pin} />
                </Hop>
              </SlideIn>
            ))}
            <Pop at={at("cidade", 0.93)}>
              <Pin at={PICKED} big />
            </Pop>
          </MapCanvas>
        </Settle>
      </div>
    </Stage>
  );
};
