import React, { createContext, useContext } from "react";
import { AbsoluteFill, Composition, Html5Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { loadStylesheets } from "./stylesheets";
import { ease, ramp, useTime } from "./time";

export type Transition = "fade" | "push" | "zoom" | "whip";

export type SceneTiming = {
  kind: "scene";
  id: string;
  start: number;
  dur: number;
  under: number;
  zoom: number;
  tin: Transition | "";
  tinLen: number;
  tout: Transition | "";
  toutLen: number;
  words: [string, number][];
  vars: Record<string, unknown>;
};
export type FlashTiming = { kind: "flash"; start: number; dur: number; under: number; color: string };
export type ReelProps = {
  fps: number;
  width: number;
  height: number;
  total: number;
  audio: string | null;
  stylesheets: string[];
  scenes: (SceneTiming | FlashTiming)[];
};

const SceneContext = createContext<SceneTiming | null>(null);

export const useScene = () => {
  const scene = useContext(SceneContext);
  if (!scene) throw new Error("useScene() outside a scene");
  return scene;
};

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

export const useCue = () => {
  const scene = useScene();
  return (word: string, fallback: number, nth = 0) => {
    const hits = scene.words.filter(([said]) => plain(said) === plain(word));
    return hits[nth]?.[1] ?? fallback * scene.dur;
  };
};

export const useEnd = () => {
  const scene = useScene();
  return scene.dur + scene.toutLen + 0.2;
};

const revealStyle = (scene: SceneTiming, t: number): React.CSSProperties => {
  if (scene.tin === "fade") return { opacity: ramp(t, 0, scene.tinLen, ease.linear) };
  if (scene.tin === "zoom") return { opacity: ramp(t, 0, scene.tinLen * 0.6, ease.out) };
  return {};
};

const Slot: React.FC<{ scene: SceneTiming; children: React.ReactNode }> = ({ scene, children }) => {
  const t = useTime();
  return (
    <AbsoluteFill style={revealStyle(scene, t)}>
      <SceneContext.Provider value={scene}>{children}</SceneContext.Provider>
    </AbsoluteFill>
  );
};

export type SceneComponents = Record<string, React.FC>;

const Reel: React.FC<ReelProps & { components: SceneComponents; Placeholder: React.FC }> = (props) => {
  const { fps } = useVideoConfig();
  loadStylesheets(props.stylesheets);
  const frames = (seconds: number) => Math.round(seconds * fps);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {props.scenes.map((s, i) => {
        const from = frames(s.start);
        const length = Math.max(1, frames(s.start + s.dur + s.under) - from);
        if (s.kind === "flash") {
          return (
            <Sequence key={i} from={from} durationInFrames={length} name="flash">
              <AbsoluteFill style={{ background: s.color }} />
            </Sequence>
          );
        }
        const Scene = props.components[s.id] ?? props.Placeholder;
        return (
          <Sequence key={i} from={from} durationInFrames={length} name={s.id}>
            <Slot scene={s}>
              <Scene />
            </Slot>
          </Sequence>
        );
      })}
      {props.audio && <Html5Audio src={staticFile(props.audio)} />}
    </AbsoluteFill>
  );
};

const EMPTY: ReelProps = { fps: 30, width: 1080, height: 1920, total: 1, audio: null, stylesheets: [], scenes: [] };

export const reelRoot = (components: SceneComponents, Placeholder: React.FC): React.FC => {
  const Bound: React.FC<ReelProps> = (props) => <Reel {...props} components={components} Placeholder={Placeholder} />;
  return () => (
    <Composition
      id="Reel"
      component={Bound}
      width={EMPTY.width}
      height={EMPTY.height}
      fps={EMPTY.fps}
      durationInFrames={EMPTY.fps}
      defaultProps={EMPTY}
      calculateMetadata={({ props }) => ({
        fps: props.fps,
        width: props.width,
        height: props.height,
        durationInFrames: Math.max(1, Math.round(props.total * props.fps)),
      })}
    />
  );
};
