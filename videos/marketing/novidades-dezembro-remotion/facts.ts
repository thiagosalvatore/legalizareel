export const INSS_WITHOUT = 40570.68;
export const INSS_WITH = 20285.34;
export const DECAYED_NOTE = "6 meses com mais de 5 anos saíram do cálculo";
export const COMPANY = "Construtora Horizonte";
export const SIMULATOR_URL = "legalizaobra.com/cliente/simulador/construtora-horizonte";
export const COMPANY_COLOR = "#c2410c";
export const COMPANY_HEX = "C2410C";
export const MONTHS = [
  "Jun/20", "Jul/20", "Ago/20", "Set/20", "Out/20", "Nov/20",
  "Dez/20", "Jan/21", "Fev/21", "Mar/21", "Abr/21", "Mai/21",
];
export const DECAYED = 6;
export const brlCents = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);
