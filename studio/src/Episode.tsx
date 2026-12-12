import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { BODY, C, HEAD, loadBrandFonts } from "./brand";
import { Bg, Illustration, PhotoBg } from "./visuals";

loadBrandFonts();

export type Card = { title: string; text: string };
export type Scene = {
  type: "hook" | "statement" | "stat" | "list" | "compare" | "steps" | "outro";
  narration: string;
  audio: string;
  frames: number;
  audioFrames: number;
  headline?: string;
  kicker?: string;
  value?: number;
  decimals?: number;
  grouping?: boolean;
  prefix?: string;
  suffix?: string;
  label?: string;
  items?: string[];
  left?: Card;
  right?: Card;
  steps?: string[];
  bg?: Bg;
  illus?: string;
};

export type EpisodeProps = {
  vertical: boolean;
  captions: boolean;
  series: string;
  music?: string;
  scenes: Scene[];
};

export const calcEpisode: CalculateMetadataFunction<EpisodeProps> = ({ props }) => ({
  durationInFrames: Math.max(30, props.scenes.reduce((a, s) => a + s.frames, 0)),
});

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// "*word*" -> highlighted span
const Rich: React.FC<{ text: string; color?: string }> = ({ text, color = C.spark }) => (
  <>
    {text.split(/(\*[^*]+\*)/g).map((part, i) =>
      part.startsWith("*") && part.endsWith("*") ? (
        <span key={i} style={{ color }}>{part.slice(1, -1)}</span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    )}
  </>
);

const Mark: React.FC<{ size: number; draw?: number }> = ({ size, draw = 1 }) => (
  <svg viewBox="0 0 100 110" width={size} height={size * 1.1}>
    <path
      d="M30 34 A22 22 0 1 1 58 55 Q50 59 50 70"
      fill="none"
      stroke={C.spark}
      strokeWidth={12}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - draw}
    />
    <path d="M21 36 L39 36 L30 50 Z" fill={C.spark} opacity={draw > 0.95 ? 1 : 0} />
    <circle cx="50" cy="92" r="8" fill={C.signal} opacity={draw > 0.6 ? 1 : 0} />
  </svg>
);

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const big = Math.max(width, height);
  return (
    <AbsoluteFill style={{ backgroundColor: C.night, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: big * 0.75,
          height: big * 0.75,
          left: -big * 0.28,
          top: height * 0.35,
          borderRadius: "50%",
          border: `6px solid ${C.ring}`,
          translate: `${Math.sin(frame / 240) * 40}px ${Math.cos(frame / 300) * 30}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: big * 0.5,
          height: big * 0.5,
          left: width - big * 0.22,
          top: -big * 0.18,
          borderRadius: "50%",
          border: `6px solid ${C.ring}`,
          translate: `${Math.cos(frame / 260) * 30}px ${Math.sin(frame / 200) * 30}px`,
        }}
      />
    </AbsoluteFill>
  );
};

// enter/exit wrapper for each scene's content
const SceneShell: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(f, [0, 10, frames - 8, frames], [0, 1, 1, 0], clamp),
        translate: `0px ${interpolate(f, [0, 16], [40, 0], { ...clamp, easing: ease })}px`,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const useAppear = (delay: number) => {
  const f = useCurrentFrame();
  return {
    opacity: interpolate(f, [delay, delay + 12], [0, 1], clamp),
    translate: `0px ${interpolate(f, [delay, delay + 18], [30, 0], { ...clamp, easing: ease })}px`,
  };
};

const Appear: React.FC<{ delay: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  delay,
  style,
  children,
}) => {
  const a = useAppear(delay);
  return <div style={{ ...style, ...a }}>{children}</div>;
};

const Kicker: React.FC<{ text?: string; v: boolean }> = ({ text, v }) =>
  text ? (
    <div
      style={{
        fontFamily: BODY,
        fontWeight: 700,
        fontSize: v ? 40 : 34,
        letterSpacing: 3,
        textTransform: "uppercase",
        color: C.signal,
      }}
    >
      {text}
    </div>
  ) : null;

const Headline: React.FC<{ text: string; v: boolean; size?: number; align?: "center" | "left" }> = ({ text, v, size, align = "center" }) => {
  const f = useCurrentFrame();
  let hl = false;
  const words = text.split(" ").map((raw) => {
    const startHl = raw.startsWith("*");
    if (startHl) hl = true;
    const on = hl;
    const m = raw.match(/\*([^\w*]*)$/);
    if (m && raw.length > 1) hl = false;
    const tail = m ? m[1] : "";
    return { w: raw.replace(/\*/g, "").slice(0, raw.replace(/\*/g, "").length - tail.length), on, tail };
  });
  return (
    <div
      style={{
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: size ?? (v ? 96 : 104),
        lineHeight: 1.05,
        letterSpacing: -2,
        color: C.paper,
        textAlign: align,
        overflowWrap: "anywhere",
        textShadow: "0 4px 30px rgba(0,0,0,0.45)",
      }}
    >
      {words.map((wd, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            marginRight: "0.25em",
            color: wd.on ? C.spark : C.paper,
            opacity: interpolate(f, [4 + i * 3, 12 + i * 3], [0, 1], clamp),
            translate: `0px ${interpolate(f, [4 + i * 3, 16 + i * 3], [24, 0], { ...clamp, easing: ease })}px`,
          }}
        >
          {wd.w}
          {wd.tail ? <span style={{ color: C.paper }}>{wd.tail}</span> : null}
        </span>
      ))}
    </div>
  );
};

const SceneView: React.FC<{ s: Scene; v: boolean }> = ({ s, v }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxW = v ? 920 : 1500;
  const col: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: v ? 44 : 36,
    maxWidth: maxW,
  };

  if (s.illus) {
    return (
      <div style={{ display: "flex", flexDirection: v ? "column" : "row", alignItems: "center", gap: v ? 40 : 60, width: v ? 960 : 1760 }}>
        <div style={{ flex: v ? undefined : "0 0 880px" }}>
          <Illustration name={s.illus} w={v ? 900 : 880} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: v ? "center" : "flex-start", flex: 1 }}>
          <Appear delay={0}>
            <Kicker text={s.kicker} v={v} />
          </Appear>
          <Headline text={s.headline ?? ""} v={v} size={v ? 84 : 80} align={v ? "center" : "left"} />
        </div>
      </div>
    );
  }
  switch (s.type) {
    case "hook":
      return (
        <div style={col}>
          <Mark size={v ? 260 : 200} draw={interpolate(f, [0, fps * 1.2], [0, 1], { ...clamp, easing: ease })} />
          <Appear delay={8}>
            <Headline text={s.headline ?? ""} v={v} size={v ? 110 : 120} />
          </Appear>
          <Appear delay={20}>
            <Kicker text={s.kicker} v={v} />
          </Appear>
        </div>
      );
    case "statement":
      return (
        <div style={col}>
          <Appear delay={0}>
            <Kicker text={s.kicker} v={v} />
          </Appear>
          <Appear delay={6}>
            <Headline text={s.headline ?? ""} v={v} />
          </Appear>
        </div>
      );
    case "stat": {
      const val = interpolate(f, [6, 6 + fps * 1.4], [0, s.value ?? 0], { ...clamp, easing: ease });
      return (
        <div style={col}>
          <Appear delay={0}>
            <Kicker text={s.kicker} v={v} />
          </Appear>
          <div
            style={{
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: v ? 200 : 230,
              lineHeight: 1,
              color: C.spark,
              letterSpacing: -6,
              fontVariantNumeric: "tabular-nums",
              textAlign: "center",
            }}
          >
            {s.prefix ?? ""}
            {val.toLocaleString("en-US", {
              minimumFractionDigits: s.decimals ?? 0,
              maximumFractionDigits: s.decimals ?? 0,
              useGrouping: s.grouping ?? true,
            })}
            <span style={{ fontSize: v ? 90 : 100, color: C.paper }}>{s.suffix ?? ""}</span>
          </div>
          <Appear delay={18}>
            <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: v ? 52 : 48, color: C.muted, textAlign: "center" }}>
              <Rich text={s.label ?? ""} color={C.paper} />
            </div>
          </Appear>
        </div>
      );
    }
    case "list":
      return (
        <div style={{ ...col, alignItems: "stretch", width: v ? 920 : 1300 }}>
          <Appear delay={0}>
            <Headline text={s.headline ?? ""} v={v} size={v ? 80 : 84} />
          </Appear>
          {(s.items ?? []).map((it, i) => (
            <Appear
              key={i}
              delay={14 + i * Math.round(s.audioFrames / ((s.items?.length ?? 1) + 1))}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                background: C.night2,
                borderRadius: 24,
                padding: v ? "30px 36px" : "26px 36px",
              }}
            >
              <div
                style={{
                  flex: "0 0 auto",
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  background: C.spark,
                  color: C.night,
                  fontFamily: HEAD,
                  fontWeight: 700,
                  fontSize: 36,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </div>
              <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: v ? 48 : 46, color: C.paper, lineHeight: 1.2 }}>
                <Rich text={it} />
              </div>
            </Appear>
          ))}
        </div>
      );
    case "compare": {
      const card = (c: Card | undefined, accent: string, d: number) => (
        <Appear
          delay={d}
          style={{
            flex: 1,
            background: C.night2,
            borderRadius: 28,
            padding: v ? "40px 44px" : "48px 52px",
            border: `3px solid ${accent}`,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: v ? 64 : 64, color: accent }}>{c?.title}</div>
          <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: v ? 46 : 42, color: C.paper, lineHeight: 1.25 }}>
            <Rich text={c?.text ?? ""} />
          </div>
        </Appear>
      );
      return (
        <div style={{ ...col, width: v ? 920 : 1500 }}>
          {s.headline ? (
            <Appear delay={0}>
              <Headline text={s.headline} v={v} size={v ? 80 : 84} />
            </Appear>
          ) : null}
          <div style={{ display: "flex", flexDirection: v ? "column" : "row", gap: 36, width: "100%" }}>
            {card(s.left, C.signal, 10)}
            {card(s.right, C.spark, 10 + Math.round(s.audioFrames / 2.2))}
          </div>
        </div>
      );
    }
    case "steps": {
      const n = s.steps?.length ?? 1;
      return (
        <div style={{ ...col, width: v ? 920 : 1640 }}>
          {s.headline ? (
            <Appear delay={0}>
              <Headline text={s.headline} v={v} size={v ? 80 : 84} />
            </Appear>
          ) : null}
          <div style={{ display: "flex", flexDirection: v ? "column" : "row", alignItems: "stretch", gap: v ? 20 : 24, width: "100%" }}>
            {(s.steps ?? []).map((st, i) => (
              <React.Fragment key={i}>
                <Appear
                  delay={12 + i * Math.round(s.audioFrames / (n + 1))}
                  style={{
                    flex: 1,
                    background: i === n - 1 ? C.spark : C.night2,
                    color: i === n - 1 ? C.night : C.paper,
                    borderRadius: 24,
                    padding: v ? "28px 36px" : "36px 30px",
                    fontFamily: BODY,
                    fontWeight: 700,
                    fontSize: v ? 46 : 40,
                    lineHeight: 1.2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  {st}
                </Appear>
                {i < n - 1 ? (
                  <Appear
                    delay={12 + i * Math.round(s.audioFrames / (n + 1)) + 6}
                    style={{ alignSelf: "center", color: C.signal, fontFamily: HEAD, fontWeight: 700, fontSize: 56 }}
                  >
                    {v ? "↓" : "→"}
                  </Appear>
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }
    case "outro":
      return (
        <div style={col}>
          <Mark size={v ? 200 : 160} draw={interpolate(f, [0, fps], [0, 1], { ...clamp, easing: ease })} />
          <Appear delay={6}>
            <Kicker text={s.kicker ?? "Next in the loop"} v={v} />
          </Appear>
          <Appear delay={12}>
            <Headline text={s.headline ?? ""} v={v} size={v ? 90 : 96} />
          </Appear>
          <Appear
            delay={28}
            style={{
              marginTop: 10,
              background: C.spark,
              color: C.night,
              borderRadius: 999,
              padding: v ? "26px 56px" : "22px 52px",
              fontFamily: BODY,
              fontWeight: 700,
              fontSize: v ? 48 : 40,
            }}
          >
            Subscribe & join the loop
          </Appear>
        </div>
      );
  }
};

// Captions: narration split into short chunks, timed by character share
const Captions: React.FC<{ s: Scene; v: boolean }> = ({ s, v }) => {
  const f = useCurrentFrame();
  const words = s.narration.split(/\s+/).filter(Boolean);
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += 6) chunks.push(words.slice(i, i + 6).join(" "));
  const total = chunks.reduce((a, c) => a + c.length + 1, 0);
  let acc = 0;
  let current = chunks[chunks.length - 1] ?? "";
  for (const c of chunks) {
    const start = (acc / total) * s.audioFrames;
    acc += c.length + 1;
    const end = (acc / total) * s.audioFrames;
    if (f >= start && f < end) {
      current = c;
      break;
    }
  }
  if (f > s.audioFrames + 4) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: v ? 300 : 70 }}>
      <div
        style={{
          maxWidth: v ? 900 : 1500,
          background: "rgba(14,26,43,0.85)",
          borderRadius: 18,
          padding: v ? "16px 28px" : "12px 24px",
          fontFamily: BODY,
          fontWeight: 700,
          fontSize: v ? 52 : 40,
          color: C.paper,
          textAlign: "center",
          lineHeight: 1.25,
        }}
      >
        {current}
      </div>
    </AbsoluteFill>
  );
};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames, width } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        height: 8,
        width: (f / durationInFrames) * width,
        background: C.spark,
      }}
    />
  );
};

export const Episode: React.FC<EpisodeProps> = ({ vertical, captions, scenes, music }) => {
  let from = 0;
  return (
    <AbsoluteFill>
      <Background />
      {scenes.map((s, i) => {
        const start = from;
        from += s.frames;
        return (
          <Sequence key={i} name={`${i + 1}-${s.type}`} from={start} durationInFrames={s.frames}>
            {s.bg ? <PhotoBg bg={s.bg} frames={s.frames} seed={i} /> : null}
            {i > 0 ? <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35} /> : null}
            {s.type === "stat" ? (
              <Sequence from={Math.round(1.4 * 30)} layout="none">
                <Audio src={staticFile("sfx/ding.wav")} volume={0.12} />
              </Sequence>
            ) : null}
            <SceneShell frames={s.frames}>
              <SceneView s={s} v={vertical} />
            </SceneShell>
            {s.audio ? <Audio src={staticFile(s.audio)} /> : null}
            {captions ? <Captions s={s} v={vertical} /> : null}
          </Sequence>
        );
      })}
      {music ? <Audio src={staticFile(music)} volume={0.16} /> : null}
      <Progress />
    </AbsoluteFill>
  );
};
