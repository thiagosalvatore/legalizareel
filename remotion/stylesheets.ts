import { continueRender, delayRender, staticFile } from "remotion";

const linked = new Set<string>();

export const loadStylesheets = (files: string[]) => {
  const fresh = files.filter((file) => !linked.has(file));
  if (!fresh.length) return;
  const handle = delayRender(`stylesheets ${fresh.join(", ")}`);
  const loads = fresh.map((file) => {
    linked.add(file);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = staticFile(file);
    document.head.appendChild(link);
    return new Promise<void>((resolve, reject) => {
      link.onload = () => resolve();
      link.onerror = () => reject(new Error(`could not load ${file}`));
    });
  });
  Promise.all(loads)
    .then(() => document.fonts.ready)
    .then(() => continueRender(handle));
};
