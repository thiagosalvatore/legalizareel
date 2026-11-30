import React from "react";
import { useCue } from "../../../remotion/reel";
import {
  Button, Card, CardIn, Check, Cursor, Focus, GuideRow, Highlight, Leave, Pop, Press, Rays, Settle, Shake, Slam, Stage,
  Sticker, Tag, WordsIn,
} from "../../../themes/legalizaobra-remotion";
import { GUIDE_VALUE, box, head } from "./layout";

const PAID_MONTHS = ["Fevereiro 2026", "Março 2026", "Abril 2026", "Maio 2026"];
const ROW_BUTTON = { x: 700, y: 886 };
const SHEET_BUTTON = { x: 1560, y: 628 };
const EMAIL_BUTTON = { x: 1660, y: 800 };
const CONFIRM_AFTER_JUROS = 0.35;

export const DarfNova: React.FC = () => {
  const at = useCue();
  const venceu = at("venceu", 0.07) - 0.05;
  const clique = at("clique", 0.2) - 0.05;
  const gera = at("gera", 0.26);
  const confirm = at("juros", 0.58) + CONFIRM_AFTER_JUROS;
  const manda = at("manda", 0.74);
  const email = at("e-mail", 0.89) - 0.05;
  return (
    <Stage tone="light">
      <Leave at={gera - 0.2} variant="fade">
        <WordsIn className="big s96" style={head} words={["A", "guia", { text: "venceu?", className: "hl-warn" }]} at={[at("A", 0.01), at("guia", 0.04), venceu]} />
      </Leave>
      <Leave at={manda - 0.25} variant="fade">
        <WordsIn
          className="big s96"
          style={head}
          words={["Nova", "guia,", "com", { text: "multa", className: "hl" }, "e", { text: "juros", className: "hl" }]}
          at={[at("nova", 0.32), at("guia", 0.36, 1), at("com", 0.43), at("multa", 0.48), at("e", 0.55), at("juros", 0.58)].map((t) => t - 0.05)}
        />
      </Leave>
      <WordsIn className="big s96" style={head} words={["Direto", "ao", { text: "cliente", className: "hl" }]} at={[manda, at("ao", 0.79), at("cliente", 0.8)].map((t) => t - 0.05)} />
      <Focus at={gera} style={box(140, 260, 760, { display: "flex", flexDirection: "column", gap: 18 })}>
        {PAID_MONTHS.map((month) => (
          <Settle key={month}>
            <GuideRow month={month} value={GUIDE_VALUE} status={<Check at={-1} size={52} />} />
          </Settle>
        ))}
        <Shake at={venceu + 0.2}>
          <Slam at={venceu}>
            <GuideRow
              tone="warning"
              month="Junho 2026"
              value={GUIDE_VALUE}
              status={<Tag tone="warning">!</Tag>}
              action={
                <span style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <span className="rm-note">
                    <Highlight at={venceu + 0.3} color="var(--warning)">Pagamento não encontrado</Highlight>
                  </span>
                  <Press at={clique} style={{ marginLeft: "auto" }}>
                    <Button>Gerar nova guia</Button>
                  </Press>
                </span>
              }
            />
          </Slam>
        </Shake>
      </Focus>
      <div style={box(1000, 260, 780)}>
        <CardIn at={gera} from="right">
          <Card className="rm-sheet">
            <div className="big s64">Gerar nova guia</div>
            <p className="rm-sheet-text">
              A guia de <b>Junho 2026</b> venceu. A nova guia substitui a anterior e sai com{" "}
              <Highlight at={at("multa", 0.48) - 0.05}>multa</Highlight> e <Highlight at={at("juros", 0.58) - 0.05}>juros</Highlight>.
            </p>
            <div className="rm-sheet-actions">
              <Button variant="secondary">Cancelar</Button>
              <Press at={confirm}>
                <Button>Gerar nova guia</Button>
              </Press>
            </div>
          </Card>
        </CardIn>
      </div>
      <div style={box(1000, 740, 780, { display: "flex", alignItems: "center", justifyContent: "center", gap: 30 })}>
        <div style={{ position: "relative" }}>
          <Rays at={confirm + 0.1} radius={240} />
          <Sticker at={confirm + 0.1} rotation={-4}>
            <Card style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 30px" }}>
              <Check at={confirm + 0.2} size={56} />
              <span className="rm-sticker-text">Nova guia gerada</span>
            </Card>
          </Sticker>
        </div>
        <Pop at={manda}>
          <Press at={email}>
            <Button variant="secondary">E-mail</Button>
          </Press>
        </Pop>
      </div>
      <div style={box(1000, 880, 780, { display: "flex", justifyContent: "center" })}>
        <Pop at={email + 0.2}>
          <Tag>Enviada a Carlos Andrade</Tag>
        </Pop>
      </div>
      <Cursor clicks={[{ at: clique, ...ROW_BUTTON }, { at: confirm, ...SHEET_BUTTON }, { at: email, ...EMAIL_BUTTON }]} leaveAt={email + 0.4} />
    </Stage>
  );
};
