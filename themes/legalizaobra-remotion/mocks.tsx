import React from "react";
import { ease, ramp, useTime } from "../../remotion/time";

type Box = { className?: string; style?: React.CSSProperties; children?: React.ReactNode };

export const Card: React.FC<Box> = ({ className, style, children }) => (
  <div className={`rm-card ${className ?? ""}`} style={style}>
    {children}
  </div>
);

export const Tag: React.FC<Box & { tone?: "mint" | "warning" | "teal" }> = ({ tone = "mint", className, style, children }) => (
  <span className={`rm-tag ${tone} ${className ?? ""}`} style={style}>
    {children}
  </span>
);

export const Button: React.FC<Box & { variant?: "primary" | "secondary" }> = ({ variant = "primary", className, style, children }) => (
  <span className={`rm-button ${variant} ${className ?? ""}`} style={style}>
    {children}
  </span>
);

export const ChatBubble: React.FC<Box & { side?: "out" | "in"; meta?: React.ReactNode }> = ({ side = "out", meta, className, style, children }) => (
  <div className={`rm-bubble-row ${side} ${className ?? ""}`} style={style}>
    <div className={`rm-bubble ${side}`}>{children}</div>
    {meta && <div className="rm-bubble-meta">{meta}</div>}
  </div>
);

export const GuideCard: React.FC<Box & { month: string; value: string }> = ({ month, value, className, style, children }) => (
  <Card className={`rm-guide-card ${className ?? ""}`} style={style}>
    <Tag tone="teal">Guia DARF</Tag>
    <div className="rm-guide-month">{month}</div>
    <div className="rm-guide-value">{value}</div>
    {children}
  </Card>
);

export const GuideRow: React.FC<Box & { month: React.ReactNode; value: React.ReactNode; status?: React.ReactNode; action?: React.ReactNode; tone?: "warning" }> = ({
  month,
  value,
  status,
  action,
  tone,
  className,
  style,
}) => (
  <div className={`rm-guide-row ${tone ?? ""} ${className ?? ""}`} style={style}>
    <span className="rm-guide-row-month">{month}</span>
    <span className="rm-guide-row-value">{value}</span>
    <span className="rm-guide-row-status">{status}</span>
    {action && <span className="rm-guide-row-action">{action}</span>}
  </div>
);

export type Point = { x: number; y: number };

const BLOCKS = [
  [40, 40, 230, 150], [300, 40, 170, 150], [500, 40, 260, 110], [790, 40, 250, 150],
  [40, 230, 150, 210], [220, 230, 290, 120], [540, 190, 220, 160], [790, 230, 250, 120],
  [40, 480, 300, 170], [370, 520, 200, 130], [600, 400, 160, 250], [790, 390, 250, 260],
  [40, 690, 220, 180], [290, 690, 300, 180], [620, 690, 200, 180], [850, 690, 190, 180],
];

export const MapCanvas: React.FC<Box & { width: number; height: number; view?: string; overlay?: React.ReactNode }> = ({
  width,
  height,
  view,
  overlay,
  className,
  style,
  children,
}) => (
  <div className={`rm-map ${className ?? ""}`} style={{ width, height, ...style }}>
    <div className="rm-map-layer" style={{ transform: view }}>
      <svg viewBox="0 0 1080 900" preserveAspectRatio="xMidYMid slice" className="rm-map-art">
        {BLOCKS.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={18} fill="var(--white)" opacity={0.8} />
        ))}
        <path d="M-20 470 C 220 420, 360 560, 560 520 S 900 420, 1100 470" fill="none" stroke="var(--mint-2)" strokeWidth={34} strokeLinecap="round" />
      </svg>
      {children}
    </div>
    {overlay}
  </div>
);

export const Pin: React.FC<{ at: Point; big?: boolean; style?: React.CSSProperties }> = ({ at, big = false, style }) =>
  big ? (
    <svg className="rm-pin big" viewBox="0 0 64 80" style={{ left: at.x, top: at.y, ...style }}>
      <path d="M32 78C14 56 6 44 6 30a26 26 0 0 1 52 0c0 14-8 26-26 48z" fill="var(--teal-deep)" stroke="var(--white)" strokeWidth={5} />
      <circle cx={32} cy={30} r={10} fill="var(--white)" />
    </svg>
  ) : (
    <span className="rm-pin" style={{ left: at.x, top: at.y, ...style }} />
  );

export const PinCard: React.FC<Box & { address: React.ReactNode; place: string; owner: string; area: React.ReactNode }> = ({
  address,
  place,
  owner,
  area,
  className,
  style,
  children,
}) => (
  <Card className={`rm-pin-card ${className ?? ""}`} style={style}>
    <div className="rm-pin-card-address">{address}</div>
    <div className="rm-pin-card-place">{place}</div>
    <div className="rm-pin-card-owner">{owner}</div>
    <div className="rm-pin-card-area">{area}</div>
    {children}
  </Card>
);

export const CrmColumn: React.FC<Box & { title: string; count?: number; total?: string }> = ({ title, count, total, className, style, children }) => (
  <div className={`rm-column ${className ?? ""}`} style={style}>
    <div className="rm-column-head">
      <span>{title}</span>
      {count !== undefined && <span className="rm-column-count">{count}</span>}
      {total && <span className="rm-column-total">{total}</span>}
    </div>
    <div className="rm-column-cards">{children}</div>
  </div>
);

export const CrmCard: React.FC<Box & { name: string; place?: string; economia?: React.ReactNode; badge?: React.ReactNode; value?: string }> = ({
  name,
  place,
  economia,
  badge,
  value,
  className,
  style,
  children,
}) => (
  <div className={`rm-crm-card ${className ?? ""}`} style={style}>
    <div className="rm-crm-card-name">{name}</div>
    {place && <div className="rm-crm-card-place">{place}</div>}
    {economia && <div className="rm-crm-card-economia">{economia}</div>}
    {(badge || value) && (
      <div className="rm-crm-card-foot">
        {badge}
        {value && <span className="rm-crm-card-value">{value}</span>}
      </div>
    )}
    {children}
  </div>
);

export const ChatWindow: React.FC<Box & { title: string }> = ({ title, className, style, children }) => (
  <Card className={`rm-window ${className ?? ""}`} style={style}>
    <div className="rm-window-bar">
      <i />
      <i />
      <i />
      <span>{title}</span>
    </div>
    <div className="rm-window-body">{children}</div>
  </Card>
);

export const AttentionRow: React.FC<Box & { obra: string; detail: React.ReactNode; action?: React.ReactNode }> = ({
  obra,
  detail,
  action,
  className,
  style,
}) => (
  <div className={`rm-attention ${className ?? ""}`} style={style}>
    <span className="rm-attention-mark">!</span>
    <div className="rm-attention-text">
      <div className="rm-attention-obra">{obra}</div>
      <div className="rm-attention-detail">{detail}</div>
    </div>
    {action}
  </div>
);

export const FilterChip: React.FC<Box> = ({ className, style, children }) => (
  <span className={`rm-filter ${className ?? ""}`} style={style}>
    {children}
    <svg viewBox="0 0 24 24" width={26} height={26}>
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export const ObraRow: React.FC<Box & { address: string; place: string; owner: string; area: string; date: string; action?: React.ReactNode }> = ({
  address,
  place,
  owner,
  area,
  date,
  action,
  className,
  style,
}) => (
  <div className={`rm-obra-row ${className ?? ""}`} style={style}>
    <div>
      <div className="rm-obra-row-address">{address}</div>
      <div className="rm-obra-row-place">{place}</div>
    </div>
    <span className="rm-obra-row-owner">{owner}</span>
    <span className="rm-obra-row-area">{area}</span>
    <span className="rm-obra-row-date">{date}</span>
    {action}
  </div>
);

export const StepCard: React.FC<Box & { n: number }> = ({ n, className, style, children }) => (
  <div className={`rm-step ${className ?? ""}`} style={style}>
    <span className="rm-step-num">{n}</span>
    <span>{children}</span>
  </div>
);

export const Checkbox: React.FC<Box & { label: React.ReactNode; checkedAt?: number }> = ({ label, checkedAt = Infinity, className, style, children }) => {
  const t = useTime();
  const pop = ramp(t, checkedAt, checkedAt + 0.25, ease.backOut(2.4));
  const draw = ramp(t, checkedAt + 0.05, checkedAt + 0.3, ease.out);
  return (
    <div className={`rm-checkbox ${className ?? ""}`} style={style}>
      <span className="rm-checkbox-box">
        <span className="rm-checkbox-fill" style={{ transform: `scale(${pop})` }} />
        <svg viewBox="0 0 24 24">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        </svg>
      </span>
      <div className="rm-checkbox-text">
        <div className="rm-checkbox-label">{label}</div>
        {children && <div className="rm-checkbox-hint">{children}</div>}
      </div>
    </div>
  );
};

export const MonthChip: React.FC<Box> = ({ className, style, children }) => (
  <span className={`rm-month ${className ?? ""}`} style={style}>
    {children}
  </span>
);

export const Field: React.FC<Box & { label: string }> = ({ label, className, style, children }) => (
  <div className={`rm-field ${className ?? ""}`} style={style}>
    <span className="rm-field-label">{label}</span>
    <span className="rm-field-input">{children}</span>
  </div>
);

export const PublicPage: React.FC<Box & { company: React.ReactNode; color: string; url?: React.ReactNode; title?: string }> = ({
  company,
  color,
  url,
  title = "Simule o INSS da sua obra",
  className,
  style,
  children,
}) => (
  <div className={`rm-public ${url ? "framed" : ""} ${className ?? ""}`} style={{ ["--brand" as string]: color, ...style }}>
    {url && (
      <div className="rm-window-bar">
        <i />
        <i />
        <i />
        <span className="rm-public-url">{url}</span>
      </div>
    )}
    <div className="rm-public-body">
      <div className="rm-public-company">
        <span className="rm-public-mark" />
        {company}
      </div>
      <div className="rm-public-title">{title}</div>
      {children}
      <div className="rm-public-foot">Feito com LegalizaObra · Política de Privacidade</div>
    </div>
  </div>
);

export const ColorField: React.FC<Box & { label: string; color: string; hex: React.ReactNode }> = ({ label, color, hex, className, style }) => (
  <div className={`rm-color ${className ?? ""}`} style={style}>
    <span className="rm-field-label">{label}</span>
    <span className="rm-color-row">
      <span className="rm-color-swatch" style={{ background: color }} />
      <span className="rm-field-input">{hex}</span>
    </span>
  </div>
);

export const RunPanel: React.FC<Box & { title: React.ReactNode; progress: number }> = ({ title, progress, className, style, children }) => (
  <div className={`rm-run ${className ?? ""}`} style={style}>
    <div className="rm-run-title">{title}</div>
    <div className="rm-run-bar">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
    {children && <div className="rm-run-note">{children}</div>}
  </div>
);

export const NavList: React.FC<Box & { items: string[]; active?: number; activeAt?: number }> = ({ items, active, activeAt = -Infinity, className, style }) => {
  const t = useTime();
  return (
    <div className={`rm-nav ${className ?? ""}`} style={style}>
      {items.map((item, i) => (
        <span key={item} className={`rm-nav-item ${i === active && t >= activeAt ? "active" : ""}`}>
          {item}
        </span>
      ))}
    </div>
  );
};
