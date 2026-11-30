import React from "react";
import { ease, mix, ramp, springAt, useTime } from "../../remotion/time";

export type Words = (string | { text: string; className?: string })[];

export const WordsIn: React.FC<{
  words: Words;
  at: number | number[];
  variant?: "stamp" | "rise";
  stagger?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ words, at, variant = "stamp", stagger = 0.12, className, style }) => {
  const t = useTime();
  const times = Array.isArray(at) ? at : words.map((_, i) => at + i * stagger);
  return (
    <div className={className} style={style}>
      {words.map((word, i) => {
        const { text, className: wordClass } = typeof word === "string" ? { text: word, className: "" } : word;
        const start = times[i] ?? times[times.length - 1];
        const style: React.CSSProperties =
          variant === "stamp"
            ? (() => {
                const p = springAt(t, start, 13, 260);
                return { opacity: ramp(t, start, start + 0.06, ease.linear), transform: `scale(${mix(1.9, 1, p)}) rotate(${mix(-8, 0, p)}deg)` };
              })()
            : (() => {
                const p = ramp(t, start, start + 0.5, ease.expoOut);
                return { opacity: ramp(t, start, start + 0.2, ease.linear), transform: `translateY(${(1 - p) * 50}px)` };
              })();
        return (
          <span key={i} className={`rm-word ${wordClass ?? ""}`} style={style}>
            {text}
          </span>
        );
      })}
    </div>
  );
};

export const TypeIn: React.FC<{ text: string; at: number; cps?: number; caret?: boolean; className?: string }> = ({
  text,
  at,
  cps = 22,
  caret = true,
  className,
}) => {
  const t = useTime();
  const shown = Math.max(0, Math.min(text.length, Math.floor((t - at) * cps)));
  const typing = t >= at - 0.4 && shown < text.length;
  const blinkOn = Math.floor(t * 2.2) % 2 === 0;
  return (
    <span className={className}>
      {text.slice(0, shown)}
      {caret && (typing || blinkOn) && t >= at - 0.4 && <span className="rm-caret" />}
    </span>
  );
};

export const typedBy = (text: string, at: number, cps = 22) => at + text.length / cps;

export const Count: React.FC<{ at: number; to: number; from?: number; duration?: number; format?: (n: number) => string; className?: string }> = ({
  at,
  to,
  from = 0,
  duration = 1,
  format = (n) => String(Math.round(n)),
  className,
}) => {
  const value = mix(from, to, ramp(useTime(), at, at + duration, ease.expoOut));
  return <span className={`rm-count ${className ?? ""}`}>{format(value)}</span>;
};

export const brl = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(Math.round(n));

export const Swap: React.FC<{ at: number[]; values: React.ReactNode[]; className?: string }> = ({ at, values, className }) => {
  const t = useTime();
  const index = at.filter((time) => t >= time).length;
  const since = index ? t - at[index - 1] : Infinity;
  const p = ramp(since, 0, 0.3, ease.backOut(2));
  return (
    <span className={`rm-swap ${className ?? ""}`}>
      <span style={{ display: "inline-block", transform: index ? `translateY(${(1 - p) * 40}%)` : undefined, opacity: index ? p : 1 }}>
        {values[Math.min(index, values.length - 1)]}
      </span>
    </span>
  );
};
