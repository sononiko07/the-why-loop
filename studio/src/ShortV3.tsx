import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio, Video } from "@remotion/media";
import { BODY, C, HEAD, loadBrandFonts } from "./brand";
import { Illustration } from "./visuals";

loadBrandFonts();

export type Visual = { clip?: string; photo?: string; illus?: string; credit?: string };
export type Line = {
  text: string;
  audio: string;
  frames: number;
  audioFrames: number;
  visual: Visual;
  big?: string; // optional big overlay word/number on the visual
};
export type ShortV3Props = { title: string; music?: string; lines: Line[] };

export const calcShortV3: CalculateMetadataFunction<ShortV3Props> = ({ props }) => ({
  durationInFrames: Math.max(30, props.lines.reduce((a, l) => a + l.frames, 0)),
});

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const VisualFill: React.FC<{ v: Visual; frames: number; blur?: boolean }> = ({ v, frames, blur }) => {
  const f = useCurrentFrame();
  const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };
  if (v.clip) return <Video src={staticFile(v.clip)} muted loop style={style} />;
  if (v.photo)
    return (
      <Img
        src={staticFile(v.photo)}
        style={{ ...style, scale: interpolate(f, [0, frames], [1.05, blur ? 1.05 : 1.2], clamp) }}
      />
    );
  return <AbsoluteFill style={{ backgroundColor: C.night2 }} />;
};

// Title shown from frame 0 for the whole Short
const Title: React.FC<{ text: string }> = ({ text }) => {
  let hl = false;
  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 92,
        lineHeight: 1.02,
        letterSpacing: -2,
        color: C.paper,
        textShadow: "0 6px 30px rgba(0,0,0,0.6)",
      }}
    >
      {text.split(" ").map((raw, i) => {
        if (raw.startsWith("*")) hl = true;
        const on = hl;
        if (raw.replace(/[^\w*]/g, "").endsWith("*")) hl = false;
        return (
          <span key={i} style={{ color: on ? C.spark : C.paper, marginRight: "0.22em", display: "inline-block" }}>
            {raw.replace(/\*/g, "")}
          </span>
        );
      })}
    </div>
  );
};

// Karaoke captions: 3-word groups, the spoken word pops in yellow
const Karaoke: React.FC<{ line: Line }> = ({ line }) => {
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
  const group = timed.slice(g0, g0 + 3);
  return (
    <div
      style={{
        position: "absolute",
        top: 1500,
        left: 40,
        right: 40,
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 84,
        lineHeight: 1.1,
        textTransform: "uppercase",
        WebkitTextStroke: "3px rgba(0,0,0,0.85)",
        paintOrder: "stroke fill",
        textShadow: "0 6px 24px rgba(0,0,0,0.7)",
      }}
    >
      {group.map((t, i) => {
        const active = g0 + i === cur;
        const lift = active ? interpolate(f - t.start, [0, 4], [-10, 0], clamp) : 0;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginLeft: "0.14em",
              marginRight: "0.14em",
              color: active ? C.spark : C.paper,
              translate: `0px ${lift}px`,
            }}
          >
            {t.w}
          </span>
        );
      })}
    </div>
  );
};

const LineView: React.FC<{ line: Line }> = ({ line }) => {
  const f = useCurrentFrame();
  const punch = interpolate(f, [0, 6], [1.14, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      {/* blurred full-bleed background from the same visual */}
      <AbsoluteFill style={{ filter: "blur(40px) brightness(0.45)", scale: "1.2" }}>
        {line.visual.illus ? <AbsoluteFill style={{ backgroundColor: C.night }} /> : <VisualFill v={line.visual} frames={line.frames} blur />}
      </AbsoluteFill>
      {/* main square visual */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 470,
          width: 1000,
          height: 1000,
          borderRadius: 40,
          overflow: "hidden",
          scale: String(punch),
          boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
          backgroundColor: C.night,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {line.visual.illus ? <Illustration name={line.visual.illus} w={940} /> : <VisualFill v={line.visual} frames={line.frames} />}
        {line.big ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 200,
              color: C.spark,
              letterSpacing: -6,
              textShadow: "0 10px 40px rgba(0,0,0,0.8)",
              scale: String(interpolate(f, [2, 10], [0.6, 1], { ...clamp, easing: ease })),
              opacity: interpolate(f, [2, 6], [0, 1], clamp),
            }}
          >
            {line.big}
          </div>
        ) : null}
        {line.visual.credit ? (
          <div style={{ position: "absolute", right: 18, bottom: 12, fontFamily: BODY, fontSize: 20, color: "rgba(255,255,255,0.7)" }}>
            {line.visual.credit}
          </div>
        ) : null}
      </div>
      <Karaoke line={line} />
    </AbsoluteFill>
  );
};

export const ShortV3: React.FC<ShortV3Props> = ({ title, music, lines }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.night }}>
      {lines.map((l, i) => {
        const start = from;
        from += l.frames;
        return (
          <Sequence key={i} name={`line-${i + 1}`} from={start} durationInFrames={l.frames}>
            <LineView line={l} />
            <Audio src={staticFile(l.audio)} />
            {i > 0 ? <Audio src={staticFile("sfx/whoosh.wav")} volume={0.25} /> : null}
          </Sequence>
        );
      })}
      <Title text={title} />
      <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: (f / durationInFrames) * 1080, backgroundColor: C.spark }} />
      {music ? <Audio src={staticFile(music)} volume={0.13} /> : null}
    </AbsoluteFill>
  );
};
