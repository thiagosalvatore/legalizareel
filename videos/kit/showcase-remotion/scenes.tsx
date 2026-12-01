import React from "react";
import { useVideoConfig } from "remotion";
import {
  AttentionRow, FilterChip, ObraRow, StepCard, Checkbox, ColorField, Field, Leave, MonthChip, NavList, PublicPage, RunPanel,
  Button, CardIn, ChatBubble, ChatWindow, Check, Confetti, Count, CrmCard, CrmColumn, Cursor, GuideRow, Highlight, Hop,
  MapCanvas, Pin, PinCard, Pop, Press, Punch, Rays, Ring, Settle, Shake, Slam, SlideIn, Stage, Sticker, Strike, Swap,
  Tag, TypeIn, WordsIn, brl,
} from "../../../themes/legalizaobra-remotion";

const column: React.CSSProperties = { position: "absolute", left: 90, right: 90, top: 300, display: "flex", flexDirection: "column", gap: 44 };

export const Enter: React.FC = () => (
  <Stage tone="surface">
    <div style={column}>
      <WordsIn className="big s96" words={["Palavras", "carimbadas", { text: "no ritmo", className: "hl" }]} at={0.2} stagger={0.35} />
      <WordsIn className="big s64" words={["Ou", "subindo", "devagar"]} at={1.3} variant="rise" />
      <SlideIn at={2.0}><Tag>SlideIn</Tag></SlideIn>
      <Pop at={2.3}><Tag tone="teal">Pop</Tag></Pop>
      <CardIn at={2.7}><ChatBubble meta="Visto">Já pagou a guia?</ChatBubble></CardIn>
      <Settle at={0}><Tag tone="warning">Settle, já no palco</Tag></Settle>
    </div>
  </Stage>
);

export const Hits: React.FC = () => (
  <Stage tone="light">
    <div style={column}>
      <Slam at={0.5}><div className="big s110">Slam</div></Slam>
      <div style={{ position: "relative", alignSelf: "center" }}>
        <Rays at={1.2} />
        <Sticker at={1.2}><Tag tone="teal">Paga em 20/05/2026</Tag></Sticker>
      </div>
      <div className="big s80">
        <Punch at={1.8}><Highlight at={1.8}>marca</Highlight></Punch> e <Strike at={2.3}>pergunta</Strike>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <Check at={2.7} />
        <span className="big s80"><Count at={2.7} to={29653} format={brl} /></span>
      </div>
      <div className="big s64"><Swap at={[3.4, 3.9]} values={["Prospecção", "Em contato", "Fechado"]} /></div>
      <div className="sub"><TypeIn text="Quais obras precisam de mim?" at={3.2} /></div>
      <Shake at={4.2}><div style={{ position: "relative", alignSelf: "flex-start" }}><Ring at={4.2} /><Tag tone="warning">Atrasado · 27/11</Tag></div></Shake>
    </div>
  </Stage>
);

export const Mocks: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <Stage tone="surface">
      <div style={{ ...column, top: 280, gap: 30 }}>
        <GuideRow month="Abril 2026" value="R$ 5.906,40" status={<Check at={0.6} size={52} />} />
        <GuideRow tone="warning" month="Junho 2026" value="R$ 5.906,40" status={<Tag tone="warning">!</Tag>} action={<Press at={2.0}><Button>Gerar nova guia</Button></Press>} />
        <MapCanvas width={900} height={420}>
          {[{ x: 200, y: 140 }, { x: 420, y: 260 }, { x: 640, y: 120 }].map((at, i) => (
            <Hop key={i} at={1 + i * 0.25}><Pin at={at} /></Hop>
          ))}
          <Pin at={{ x: 760, y: 330 }} big />
        </MapCanvas>
        <div style={{ display: "flex", gap: 30 }}>
          <PinCard address="Rua Presidente Juscelino, 930" place="Castelo · Campinas" owner="Jose Carlos Mendes" area="210 m²" style={{ flex: 1 }}>
            <Button variant="secondary">Adicionar ao CRM</Button>
          </PinCard>
          <CrmColumn title="Prospecção" count={1} style={{ flex: 1 }}>
            <CrmCard name="Paulo Henrique Santos" economia="Economia R$ 31 mil" badge={<Tag tone="warning">Atrasado · 27/11</Tag>} />
          </CrmColumn>
        </div>
        <ChatWindow title="LegalizaObra conectado">
          <ChatBubble>Quais obras precisam de mim?</ChatBubble>
        </ChatWindow>
      </div>
      <Cursor clicks={[{ at: 2.0, x: 700, y: 560 }]} leaveAt={2.6} />
      <Confetti at={4.5} width={width} height={height} />
    </Stage>
  );
};

export const Pages: React.FC = () => (
  <Stage tone="surface">
    <div style={column}>
      <SlideIn at={0.2}>
        <AttentionRow obra="Residência Andrade" detail="Carlos Andrade · guia de junho sem pagamento" action={<Button>Abrir</Button>} />
      </SlideIn>
      <SlideIn at={0.5} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <FilterChip><Swap at={[1.2]} values={["Estado", "São Paulo"]} /></FilterChip>
        <FilterChip>Últimos 90 dias</FilterChip>
      </SlideIn>
      <SlideIn at={0.8}>
        <ObraRow address="Rua das Palmeiras, 120" place="Cambuí · Campinas" owner="Mariana Costa Lima" area="186,4 m²" date="18/09/2026" />
      </SlideIn>
      <Pop at={1.6}>
        <StepCard n={1}>Configurações</StepCard>
      </Pop>
    </div>
  </Stage>
);

export const Forms: React.FC = () => (
  <Stage tone="surface">
    <div style={{ ...column, gap: 30 }}>
      <div style={{ display: "flex", gap: 18 }}>
        {["Jun/20", "Jul/20", "Dez/20"].map((month, i) => (
          <Leave key={month} at={i < 2 ? 1.2 + i * 0.1 : Infinity} variant="drop">
            <MonthChip className={i < 2 ? "decayed" : ""}>{month}</MonthChip>
          </Leave>
        ))}
      </div>
      <Checkbox label="Aplicar decadência" checkedAt={0.8}>Os meses até Novembro 2020 saem do cálculo.</Checkbox>
      <NavList items={["Perfil", "Simulador", "Aparência"]} active={2} activeAt={1.0} />
      <RunPanel title="Gerando as guias: 1 de 2 · enviando Setembro 2026" progress={0.5}>Você pode sair desta página enquanto isso.</RunPanel>
      <PublicPage color="#c2410c" company="Construtora Horizonte" url="legalizaobra.com/cliente/simulador/construtora-horizonte">
        <Field label="Nome" style={{ alignSelf: "stretch" }}><TypeIn text="Rafael Oliveira" at={1.5} caret={false} /></Field>
        <ColorField label="Cor principal" color="#c2410c" hex="C2410C" style={{ alignSelf: "stretch" }} />
      </PublicPage>
    </div>
  </Stage>
);
