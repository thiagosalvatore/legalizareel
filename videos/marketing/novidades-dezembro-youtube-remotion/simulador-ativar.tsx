import React from "react";
import { useCue } from "../../../remotion/reel";
import { Button, Card, CardIn, Cursor, Leave, NavList, Press, SlideIn, Stage, Swap, TypeIn, WordsIn } from "../../../themes/legalizaobra-remotion";
import { SIMULATOR_URL } from "../novidades-dezembro-remotion/facts";
import { box, head } from "./layout";
import { NAV_BOX, PANEL_LEFT, PANEL_WIDTH, SETTINGS_TABS, SIMULADOR_TAB, navItemCenter } from "./settings";

const SLUG = "construtora-horizonte";
const SLUG_PREFIX = "legalizaobra.com/cliente/simulador/";
const EMBED = `<iframe src="https://${SIMULATOR_URL}?embed=1" title="Simulador de INSS da obra" width="100%" height="900" style="border:0" loading="lazy"></iframe>`;
const ACTIVATE_BUTTON = { x: 790, y: 735 };
const COPY_BUTTON = { x: 1490, y: 445 };

export const SimuladorAtivar: React.FC = () => {
  const at = useCue();
  const tab = at("Simulador", 0.25, 1) - 0.05;
  const ativar = at("Ativar", 0.52) - 0.05;
  const copie = at("Copie", 0.65) - 0.05;
  return (
    <Stage tone="surface">
      <Leave at={at("Configurações", 0.16) - 0.25} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["O", "seu", { text: "simulador", className: "hl" }]}
          at={[at("o", 0.05), at("seu", 0.06), at("simulador", 0.07)].map((v) => v - 0.05)}
        />
      </Leave>
      <WordsIn
        className="big s96"
        style={head}
        words={["Configurações", "→", { text: "Simulador", className: "hl" }]}
        at={[at("Configurações", 0.16) - 0.05, tab - 0.2, tab]}
      />
      <SlideIn at={0} from="left" distance={80} style={box(NAV_BOX.left, NAV_BOX.top, NAV_BOX.width)}>
        <NavList items={SETTINGS_TABS} active={SIMULADOR_TAB} activeAt={tab} />
      </SlideIn>
      <Leave at={ativar + 0.35} variant="fade" style={box(PANEL_LEFT, 280, PANEL_WIDTH)}>
        <SlideIn at={0.15}>
          <Card className="rm-sheet">
            <div className="big s64">Um simulador com a sua marca</div>
            <p className="rm-sheet-text">
              Seus clientes simulam o INSS da obra nesta página e deixam nome e WhatsApp para ver o resultado. Cada pedido chega por e-mail e entra no CRM, em Prospecção.
            </p>
            <div className="rm-field">
              <span className="rm-field-label">Endereço da página</span>
              <span className="rm-field-input">
                <span style={{ color: "#636363" }}>{SLUG_PREFIX}</span>
                <TypeIn text={SLUG} at={at("endereço", 0.39) - 0.3} cps={26} />
              </span>
            </div>
            <Press at={ativar} style={{ alignSelf: "flex-start" }}>
              <Button>Ativar simulador</Button>
            </Press>
          </Card>
        </SlideIn>
      </Leave>
      <div style={box(PANEL_LEFT, 280, PANEL_WIDTH, { display: "flex", flexDirection: "column", gap: 30 })}>
        <CardIn at={ativar + 0.3} from="down" distance={120} tilt={0}>
          <Card className="rm-sheet">
            <div className="big s64">Link do simulador</div>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span className="rm-field-input" style={{ flex: 1, fontSize: 28 }}>{SIMULATOR_URL}</span>
              <Press at={copie}>
                <Button variant="secondary"><Swap at={[copie + 0.1]} values={["Copiar", "Copiado"]} /></Button>
              </Press>
              <Button variant="secondary">Abrir</Button>
            </div>
          </Card>
        </CardIn>
        <CardIn at={at("ou", 0.84) - 0.1} from="down" distance={120} tilt={0}>
          <Card className="rm-sheet">
            <div className="big s64">Simulador no seu site</div>
            <pre className="rm-code">{EMBED}</pre>
          </Card>
        </CardIn>
      </div>
      <Cursor clicks={[{ at: tab, ...navItemCenter(SIMULADOR_TAB) }, { at: ativar, ...ACTIVATE_BUTTON }, { at: copie, ...COPY_BUTTON }]} leaveAt={copie + 0.6} />
    </Stage>
  );
};
