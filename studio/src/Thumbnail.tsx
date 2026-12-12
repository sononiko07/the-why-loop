import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BODY, C, HEAD, loadBrandFonts } from "./brand";

loadBrandFonts();

export type ThumbProps = { series: string; headline: string; big: string; photo?: string };

const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*[^*]+\*)/g).map((p, i) =>
      p.startsWith("*") && p.endsWith("*") ? (
        <span key={i} style={{ color: C.signal }}>{p.slice(1, -1)}</span>
      ) : (
        <React.Fragment key={i}>{p}</React.Fragment>
      ),
    )}
  </>
);

export const Thumbnail: React.FC<ThumbProps> = ({ series, headline, big, photo }) => (
  <AbsoluteFill style={{ backgroundColor: C.night, overflow: "hidden" }}>
    {photo ? (
      <div style={{ position: "absolute", left: 740, top: 110, width: 520, height: 520, borderRadius: "50%", overflow: "hidden", border: `12px solid ${C.signal}` }}>
        <Img src={staticFile(photo)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    ) : (
      <div style={{ position: "absolute", left: 790, top: 140, width: 470, height: 470, borderRadius: "50%", background: C.signal }} />
    )}
    <div
      style={{
        position: "absolute",
        left: 790,
        top: 140,
        width: 470,
        height: 470,
        alignItems: "center",
        justifyContent: "center",
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: big.length > 3 ? 150 : 220,
        color: C.night,
        display: photo ? "none" : "flex",
        letterSpacing: -6,
      }}
    >
      {big}
    </div>
    <div style={{ position: "absolute", left: 1040, top: 80, width: 170, height: 170, borderRadius: "50%", background: C.spark, border: `14px solid ${C.night}` }} />
    <div style={{ position: "absolute", left: 60, top: 70, width: 720, display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        style={{
          alignSelf: "flex-start",
          padding: "10px 18px",
          borderRadius: 10,
          background: C.spark,
          color: C.night,
          fontFamily: BODY,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        {series}
      </div>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 104, lineHeight: 0.98, letterSpacing: -3, color: C.paper }}>
        <Rich text={headline} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 60, bottom: 44, fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: C.paper }}>
      The <span style={{ color: C.spark }}>Why</span> Loop
    </div>
  </AbsoluteFill>
);
