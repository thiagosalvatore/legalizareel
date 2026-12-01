import React from "react";
import { useCue } from "../../../remotion/reel";
import { ease, ramp, useTime } from "../../../remotion/time";
import {
  Button, Card, Check, Checkbox, ColorField, Cursor, NavList, Press, PublicPage, Punch, Settle, Stage, Sticker, Tag, TypeIn, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { COMPANY, COMPANY_COLOR, COMPANY_HEX } from "../novidades-dezembro-remotion/facts";
import { box, head } from "./layout";
import { APARENCIA_TAB, NAV_BOX, PANEL_LEFT, SETTINGS_TABS, navItemCenter } from "./settings";

const TEAL = "#1F514C";
const PREVIEW = { left: 1180, top: 280, width: 600 };
const WAVE_ORIGIN = { x: 60, y: 320 };
const WAVE_RADIUS = 1200;
const SAVE_BUTTON = { x: 700, y: 800 };

const Preview: React.FC<{ color: string }> = ({ color }) => (
  <PublicPage color={color} company={COMPANY} title="Seu orçamento">
    <div className="rm-public-result">
      <span>Valor do orçamento</span>
      <b>R$ 48.500,00</b>
      <span>INSS estimado: R$ 12.300,00</span>
    </div>
    <Button style={{ alignSelf: "stretch", justifyContent: "center" }}>Pedir orçamento</Button>
  </PublicPage>
);

export const SimuladorCores: React.FC = () => {
  const at = useCue();
  const t = useTime();
  const tab = at("Aparência", 0.04) - 0.05;
  const cole = at("cole", 0.15) - 0.05;
  const typed = cole + COMPANY_HEX.length / 14;
  const muda = at("muda", 0.38);
  const salve = at("Salve", 0.49) - 0.05;
  const wave = ramp(t, muda - 0.05, muda + 0.6, ease.out) * WAVE_RADIUS;
  const picked = t >= typed ? COMPANY_COLOR : TEAL;
  return (
    <Stage tone="surface">
      <WordsIn className="big s96" style={head} words={["Configurações", "→", { text: "Aparência", className: "hl" }]} at={[-1, -1, tab]} />
      <Settle style={box(NAV_BOX.left, NAV_BOX.top, NAV_BOX.width)}>
        <NavList items={SETTINGS_TABS} active={APARENCIA_TAB} activeAt={tab} />
      </Settle>
      <Settle style={box(PANEL_LEFT, 280, 560)}>
        <Card className="rm-sheet" style={{ gap: 22, padding: 40 }}>
          <ColorField label="Cor principal" color={picked} hex={t < cole ? TEAL.slice(1) : <TypeIn text={COMPANY_HEX} at={cole} cps={14} />} />
          <span className="rm-checkbox-hint" style={{ marginTop: -8 }}>Botões, links e o bloco do valor total.</span>
          <ColorField label="Cor secundária" color={picked} hex="Automática" />
          <Checkbox label="Automática (derivada da principal)" checkedAt={-1} style={{ padding: "16px 20px" }} />
          <Press at={salve} style={{ alignSelf: "flex-start" }}>
            <Button>Salvar</Button>
          </Press>
        </Card>
      </Settle>
      <div style={box(PREVIEW.left, PREVIEW.top - 50, PREVIEW.width)}>
        <Tag tone="mint">Prévia</Tag>
      </div>
      <Settle style={box(PREVIEW.left, PREVIEW.top + 20, PREVIEW.width)}>
        <Punch at={at("orçamentos", 0.73) - 0.05}>
          <Card style={{ overflow: "hidden", position: "relative" }}>
            <Preview color={TEAL} />
            <div style={{ position: "absolute", inset: 0, clipPath: `circle(${wave}px at ${WAVE_ORIGIN.x}px ${WAVE_ORIGIN.y}px)` }}>
              <Preview color={COMPANY_COLOR} />
            </div>
          </Card>
        </Punch>
      </Settle>
      <div style={box(PANEL_LEFT, 900, 1200, { display: "flex", justifyContent: "center" })}>
        <Sticker at={salve + 0.25} rotation={-2}>
          <Card style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 34px" }}>
            <Check at={salve + 0.35} size={56} />
            <span className="rm-note" style={{ fontSize: 36 }}>Cores salvas. Seus clientes já veem as cores novas.</span>
          </Card>
        </Sticker>
      </div>
      <Cursor clicks={[{ at: tab, ...navItemCenter(APARENCIA_TAB) }, { at: salve, ...SAVE_BUTTON }]} leaveAt={salve + 0.5} />
    </Stage>
  );
};
