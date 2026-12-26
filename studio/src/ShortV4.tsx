import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio, Video } from "@remotion/media";
import { BODY, C, HEAD, loadBrandFonts } from "./brand";
import { Illustration } from "./visuals";
import type { Line, ShortV3Props, Visual } from "./ShortV3";

loadBrandFonts();

// V4: built for "stayed to watch". Full-bleed moving visual from frame 0,
// a huge hook headline in the first line, centred captions out of the YouTube UI zone.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const Full: React.FC<{ v: Visual; frames: number; idx: number }> = ({ v, frames, idx }) => {
  const f = useCurrentFrame();
  const punch = interpolate(f, [0, 7], [1.25, 1], { ...clamp, easing: ease });
  const drift = interpolate(f, [0, frames], [1, 1.12], clamp);
  const pan = interpolate(f, [0, frames], [0, idx % 2 ? -40 : 40], clamp);
  const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
  let inner: React.ReactNode;
  if (v.clip)
    inner = (
      <div style={{ position: "absolute", top: 0, left: -420, width: 1920, height: 1920 }}>
        <Video src={staticFile(v.clip)} muted loop trimBefore={10} style={{ width: 1920, height: 1920, objectFit: "cover" }} />
      </div>
    );
  else if (v.photo) inner = <Img src={staticFile(v.photo)} style={style} />;
  else
    inner = (
      <AbsoluteFill style={{ backgroundColor: C.night, alignItems: "center", justifyContent: "center" }}>
        <div style={{ scale: "1.1" }}>
          <Illustration name={v.illus!} w={1000} />
        </div>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill style={{ scale: String(punch * drift), translate: `${pan}px 0px` }}>
      {inner}
    </AbsoluteFill>
  );
};

const fit = (s: string, max: number, k: number) => Math.min(max, Math.floor(k / Math.max(1, s.length)));

const Hook: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const words = text.split(" ");
  let hl = false;
  return (
    <div
      style={{
        position: "absolute",
        top: 520,
        left: 50,
        right: 50,
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 118,
        lineHeight: 1.0,
        letterSpacing: -3,
        textTransform: "uppercase",
        WebkitTextStroke: "4px rgba(0,0,0,0.9)",
        paintOrder: "stroke fill",
        textShadow: "0 8px 40px rgba(0,0,0,0.85)",
        scale: String(interpolate(f, [0, 6], [1.12, 1], { ...clamp, easing: ease })),
      }}
    >
      {words.map((raw, i) => {
        if (raw.startsWith("*")) hl = true;
        const on = hl;
        if (raw.replace(/[^\w*]/g, "").endsWith("*")) hl = false;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginRight: "0.28em",
              color: on ? C.spark : C.paper,
            }}
          >
            {raw.replace(/\*/g, "")}
          </span>
        );
      })}
    </div>
  );
};

const Captions: React.FC<{ line: Line }> = ({ line }) => {
  const f = useCurrentFrame();
  const words = line.text.split(/\s+/).filter(Boolean);
  const total = words.reduce((a, w) => a + w.length + 1, 0);
  let acc = 0;
  const timed = words.map((w) => {
    const start = (acc / total) * line.audioFrames;
    acc += w.length + 1;
    return { w, start, end: (acc / total) * line.audioFrames };
  });
  let cur = timed.findIndex((t) => f >= t.start && f < t.end);
  if (cur < 0) cur = f < 1 ? 0 : timed.length - 1;
  const g0 = Math.floor(cur / 3) * 3;
  return (
    <div
      style={{
        position: "absolute",
        top: 1120,
        left: 50,
        right: 50,
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 92,
        lineHeight: 1.08,
        textTransform: "uppercase",
        WebkitTextStroke: "4px rgba(0,0,0,0.9)",
        paintOrder: "stroke fill",
        textShadow: "0 6px 28px rgba(0,0,0,0.8)",
      }}
    >
      {timed.slice(g0, g0 + 3).map((t, i) => {
        const active = g0 + i === cur;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              margin: "0 0.2em",
              color: active ? C.spark : C.paper,
              scale: active ? String(interpolate(f - t.start, [0, 4], [1.15, 1.05], clamp)) : "1",
            }}
          >
            {t.w}
          </span>
        );
      })}
    </div>
  );
};

const Big: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 560,
        left: 30,
        right: 30,
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: fit(text, 230, 1500),
        letterSpacing: -5,
        color: C.spark,
        WebkitTextStroke: "5px rgba(0,0,0,0.9)",
        paintOrder: "stroke fill",
        textShadow: "0 10px 50px rgba(0,0,0,0.9)",
        whiteSpace: "nowrap",
        scale: String(interpolate(f, [1, 8], [0.5, 1], { ...clamp, easing: ease })),
        opacity: interpolate(f, [1, 4], [0, 1], clamp),
      }}
    >
      {text}
    </div>
  );
};

export const ShortV4: React.FC<ShortV3Props> = ({ title, music, lines }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {lines.map((l, i) => {
        const start = from;
        from += l.frames;
        return (
          <Sequence key={i} name={`line-${i + 1}`} from={start} durationInFrames={l.frames}>
            <Full v={l.visual} frames={l.frames} idx={i} />
            {/* legibility gradients */}
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.2) 100%)",
              }}
            />
            {i === 0 ? <Hook text={title} /> : l.big ? <Big text={l.big} /> : null}
            {i === 0 ? null : <Captions line={l} />}
            {l.visual.credit ? (
              <div style={{ position: "absolute", left: 40, top: 70, fontFamily: BODY, fontSize: 22, color: "rgba(255,255,255,0.75)" }}>
                {l.visual.credit}
              </div>
            ) : null}
            <Audio src={staticFile(l.audio)} />
            {i > 0 ? <Audio src={staticFile("sfx/whoosh.wav")} volume={0.3} /> : <Audio src={staticFile("sfx/ding.wav")} volume={0.25} />}
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: (f / durationInFrames) * 1080, backgroundColor: C.spark }} />
      {music ? <Audio src={staticFile(music)} volume={0.14} /> : null}
    </AbsoluteFill>
  );
};
