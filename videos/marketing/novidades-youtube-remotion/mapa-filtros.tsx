import React from "react";
import { useCue } from "../../../remotion/reel";
import { Card, Cursor, FilterChip, Focus, Leave, ObraRow, Pop, Punch, Settle, SlideIn, Stage, Swap, Tag, WordsIn } from "../../../themes/legalizaobra-remotion";
import { box, head } from "./layout";

const OBRAS = [
  { address: "Rua dos Pinheiros, 1400", place: "Pinheiros · São Paulo", owner: "Urbana Incorporações", area: "8.800 m²", date: "19/09/2026" },
  { address: "Rua das Palmeiras, 120", place: "Cambuí · Campinas", owner: "Mariana Costa Lima", area: "186,4 m²", date: "18/09/2026" },
  { address: "Rua Hermantino Coelho, 455", place: "Taquaral · Campinas", owner: "Casa", area: "242 m²", date: "15/09/2026" },
];
const PICKED_ROW = 1;
const CHIPS = { estado: { x: 320, y: 485 }, cidade: { x: 620, y: 485 }, bairro: { x: 900, y: 485 } };

export const MapaFiltros: React.FC = () => {
  const at = useCue();
  const estado = at("estado", 0.78) - 0.05;
  const cidade = at("cidade", 0.85) - 0.05;
  const bairro = at("bairro", 0.94) - 0.05;
  const rowsAt = at("obras", 0.36, 1);
  return (
    <Stage tone="brand">
      <Leave at={at("O", 0.21) - 0.1} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Agora,", "os", "clientes", { text: "novos", className: "hl" }]}
          at={[at("Agora", 0.01), at("os", 0.06), at("clientes", 0.09), at("novos", 0.14)].map((t) => t - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s80"
        style={head}
        words={["Você", "filtra", "por", "estado,", "cidade", "e", { text: "bairro", className: "hl" }]}
        at={[at("Você", 0.66), at("filtra", 0.72), at("por", 0.76), estado, cidade, at("e", 0.92, 0), bairro].map((t) => t - 0.05)}
      />
      <div style={box(160, 250, 1600)}>
        <Settle>
          <Card className="rm-page">
            <Punch at={at("mapa", 0.23)}>
              <div className="big s64">Mapa de obras</div>
            </Punch>
            <div className="rm-page-sub">
              <SlideIn at={at("registradas", 0.4)} from="left" distance={20}>
                Obras ativas registradas no CNO da Receita Federal.
              </SlideIn>
              <Pop at={at("CNO", 0.51)}>
                <Tag>Dados abertos do CNO</Tag>
              </Pop>
            </div>
            <div className="rm-filters">
              <FilterChip><Swap at={[estado]} values={["Estado", "São Paulo"]} /></FilterChip>
              <FilterChip><Swap at={[cidade]} values={["Todas as cidades", "Campinas"]} /></FilterChip>
              <FilterChip><Swap at={[bairro]} values={["Bairro", "Cambuí"]} /></FilterChip>
              <FilterChip>Últimos 90 dias</FilterChip>
            </div>
            <div>
              {OBRAS.map((obra, i) => (
                <SlideIn key={obra.address} at={rowsAt + i * 0.1} from="down" distance={30}>
                  {i === PICKED_ROW ? <ObraRow {...obra} /> : <Focus at={bairro + 0.15}><ObraRow {...obra} /></Focus>}
                </SlideIn>
              ))}
            </div>
          </Card>
        </Settle>
      </div>
      <Cursor clicks={[{ at: estado, ...CHIPS.estado }, { at: cidade, ...CHIPS.cidade }, { at: bairro, ...CHIPS.bairro }]} leaveAt={bairro + 0.4} />
    </Stage>
  );
};
