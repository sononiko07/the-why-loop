import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C } from "./brand";
import { illustrations2 } from "./visuals2";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export type Bg = { photo: string; credit?: string; pos?: string; dim?: number };

// Full-bleed photo with slow Ken Burns move and a dark overlay for legibility
export const PhotoBg: React.FC<{ bg: Bg; frames: number; seed: number }> = ({ bg, frames, seed }) => {
  const f = useCurrentFrame();
  const dir = seed % 2 === 0 ? 1 : -1;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <Img
        src={staticFile(bg.photo)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: bg.pos ?? "50% 50%",
          scale: interpolate(f, [0, frames], [1.04, 1.16], clamp),
          translate: `${interpolate(f, [0, frames], [0, dir * 40], clamp)}px 0px`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(14,26,43,${(bg.dim ?? 0.35) * 0.6}) 0%, rgba(14,26,43,${bg.dim ?? 0.35}) 45%, rgba(14,26,43,0.88) 100%)`,
        }}
      />
      {bg.credit ? (
        <div
          style={{
            position: "absolute",
            right: 28,
            bottom: 22,
            fontFamily: BODY,
            fontWeight: 500,
            fontSize: 20,
            color: "rgba(244,241,234,0.7)",
          }}
        >
          Image: {bg.credit}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Svg: React.FC<{ children: React.ReactNode; w: number }> = ({ children, w }) => (
  <svg viewBox="0 0 800 600" width={w} height={(w * 600) / 800} style={{ overflow: "visible" }}>
    {children}
  </svg>
);

// White light enters a prism and fans out into a spectrum
const Prism: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cols = ["#ff3b3b", "#ff8a1f", "#ffd21f", "#3ddc6a", "#3fa9ff", "#4d5bff", "#9b4dff"];
  const beam = interpolate(f, [0, fps * 0.8], [0, 1], { ...clamp, easing: ease });
  const fan = interpolate(f, [fps * 0.7, fps * 1.8], [0, 1], { ...clamp, easing: ease });
  return (
    <Svg w={w}>
      <line x1={40} y1={330} x2={40 + 300 * beam} y2={330 - 20 * beam} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      {cols.map((c, i) => {
        const a = (-14 + i * 6) * (Math.PI / 180);
        const len = 420 * fan;
        const shimmer = 0.75 + 0.25 * Math.sin(f / 6 + i);
        return (
          <line key={i} x1={400} y1={300} x2={400 + Math.cos(a) * len} y2={300 + Math.sin(a) * len} stroke={c} strokeWidth={9} opacity={shimmer} strokeLinecap="round" />
        );
      })}
      <polygon points="400,150 300,400 500,400" fill="rgba(180,220,255,0.18)" stroke="#dff3ff" strokeWidth={4} />
    </Svg>
  );
};

// Red (long) and blue (short) travelling waves
const Waves: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const path = (lambda: number, y: number, amp: number) => {
    let d = "";
    for (let x = 0; x <= 760; x += 6) {
      const yy = y + Math.sin(((x - f * 6) / lambda) * Math.PI * 2) * amp;
      d += `${x === 0 ? "M" : "L"}${x + 20} ${yy.toFixed(1)} `;
    }
    return d;
  };
  const show2 = interpolate(f, [20, 40], [0, 1], clamp);
  return (
    <Svg w={w}>
      <text x={20} y={110} fill="#ff6b5b" fontFamily={BODY} fontWeight={700} fontSize={34}>Red · 700 nm</text>
      <path d={path(280, 200, 60)} fill="none" stroke="#ff5a4a" strokeWidth={10} strokeLinecap="round" />
      <g opacity={show2}>
        <text x={20} y={370} fill="#5fb6ff" fontFamily={BODY} fontWeight={700} fontSize={34}>Blue · 450 nm</text>
        <path d={path(180, 460, 60)} fill="none" stroke="#3fa9ff" strokeWidth={10} strokeLinecap="round" />
      </g>
    </Svg>
  );
};

// Drifting N2 / O2 molecules
const Molecules: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Svg w={w}>
      {Array.from({ length: 22 }).map((_, i) => {
        const x = 60 + rnd(i) * 680 + Math.sin(f / 20 + i) * 14;
        const y = 60 + rnd(i + 50) * 480 + Math.cos(f / 17 + i * 2) * 14;
        const rot = (f * (rnd(i + 9) - 0.5) * 3 + i * 40) % 360;
        const o2 = i % 5 === 0;
        const col = o2 ? "#ff7a6b" : "#7fb4ff";
        const pop = interpolate(f, [i * 2, i * 2 + 12], [0, 1], clamp);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${pop})`}>
            <circle cx={-14} cy={0} r={15} fill={col} />
            <circle cx={14} cy={0} r={15} fill={col} />
          </g>
        );
      })}
      <g transform="translate(560 560)">
        <circle cx={0} cy={-8} r={9} fill="#7fb4ff" />
        <circle cx={18} cy={-8} r={9} fill="#7fb4ff" />
        <text x={36} y={0} fill={C.paper} fontFamily={BODY} fontWeight={700} fontSize={26}>N2  78%</text>
        <circle cx={150} cy={-8} r={9} fill="#ff7a6b" />
        <circle cx={168} cy={-8} r={9} fill="#ff7a6b" />
        <text x={186} y={0} fill={C.paper} fontFamily={BODY} fontWeight={700} fontSize={26}>O2  21%</text>
      </g>
    </Svg>
  );
};

// Photons from the Sun: red passes straight, blue bounces off molecules
const Scatter: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const mols = Array.from({ length: 9 }).map((_, i) => ({ x: 300 + (i % 3) * 150 + rnd(i) * 40, y: 170 + Math.floor(i / 3) * 130 + rnd(i + 3) * 30 }));
  const photons = Array.from({ length: 18 }).map((_, i) => {
    const blue = i % 2 === 1;
    const start = i * 9;
    const t = f - start;
    if (t < 0) return null;
    const y0 = 180 + rnd(i + 20) * 260;
    const speed = 9;
    const mol = mols.at(i % mols.length)!;
    if (!blue) {
      const x = 90 + t * speed;
      if (x > 800) return null;
      return <circle key={i} cx={x} cy={y0} r={9} fill="#ff5a4a" />;
    }
    // travel to molecule, then deflect at a random angle
    const toMol = Math.hypot(mol.x - 90, mol.y - y0) / speed;
    if (t < toMol) {
      const p = t / toMol;
      return <circle key={i} cx={90 + (mol.x - 90) * p} cy={y0 + (mol.y - y0) * p} r={9} fill="#3fa9ff" />;
    }
    const a = rnd(i + 7) * Math.PI * 2;
    const d = (t - toMol) * speed;
    if (d > 500) return null;
    return (
      <g key={i}>
        <line x1={mol.x} y1={mol.y} x2={mol.x + Math.cos(a) * d} y2={mol.y + Math.sin(a) * d} stroke="#3fa9ff" strokeWidth={3} opacity={0.35} />
        <circle cx={mol.x + Math.cos(a) * d} cy={mol.y + Math.sin(a) * d} r={9} fill="#3fa9ff" />
      </g>
    );
  });
  return (
    <Svg w={w}>
      <circle cx={20} cy={300} r={90} fill={C.spark} opacity={0.95} />
      <circle cx={20} cy={300} r={120} fill={C.spark} opacity={0.15} />
      {mols.map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${m.y})`}>
          <circle cx={-9} cy={0} r={10} fill="#8fa3bf" />
          <circle cx={9} cy={0} r={10} fill="#8fa3bf" />
        </g>
      ))}
      {photons}
    </Svg>
  );
};

// Visible spectrum bar with the eye's sensitivity bump
const Spectrum: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(f, [0, fps * 1.2], [0, 1], { ...clamp, easing: ease });
  const m = interpolate(f, [fps * 0.8, fps * 2.2], [0, 1], { ...clamp, easing: ease });
  let curve = "";
  for (let x = 0; x <= 700; x += 10) {
    const nm = 400 + (x / 700) * 300;
    const s = Math.exp(-((nm - 555) ** 2) / (2 * 55 ** 2));
    curve += `${x === 0 ? "M" : "L"}${50 + x} ${(360 - s * 220 * m).toFixed(1)} `;
  }
  return (
    <Svg w={w}>
      <defs>
        <linearGradient id="spec" x1="0" x2="1">
          <stop offset="0" stopColor="#8b2cff" />
          <stop offset="0.18" stopColor="#3b4dff" />
          <stop offset="0.35" stopColor="#1fa8ff" />
          <stop offset="0.5" stopColor="#2fdc6a" />
          <stop offset="0.65" stopColor="#ffe11f" />
          <stop offset="0.8" stopColor="#ff8a1f" />
          <stop offset="1" stopColor="#ff2b2b" />
        </linearGradient>
      </defs>
      <rect x={50} y={380} width={700 * p} height={70} rx={14} fill="url(#spec)" />
      <path d={curve} fill="none" stroke={C.paper} strokeWidth={6} opacity={m} />
      <text x={50} y={500} fill={C.muted} fontFamily={BODY} fontWeight={700} fontSize={28}>400 nm · violet</text>
      <text x={750} y={500} textAnchor="end" fill={C.muted} fontFamily={BODY} fontWeight={700} fontSize={28}>red · 700 nm</text>
      <text x={400} y={120} textAnchor="middle" fill={C.paper} fontFamily={BODY} fontWeight={700} fontSize={30} opacity={m}>how sensitive your eyes are</text>
    </Svg>
  );
};

// Earth curve + atmosphere: the Sun sinks and the light path through the air grows
const SunsetPath: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(f, [fps * 0.5, fps * 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const ang = (90 - 82 * t) * (Math.PI / 180); // sun elevation from 90 to 8 degrees
  const ox = 560, oy = 470; // observer
  const sx = ox - Math.cos(ang) * 440;
  const sy = oy - Math.sin(ang) * 420;
  // ray from sun to observer; atmosphere top at y ~ 330 (simplified flat band)
  const pathLen = 140 / Math.max(Math.sin(ang), 0.14);
  const sky = interpolate(t, [0, 0.7, 1], [0, 0.3, 1], clamp);
  const r = Math.round(40 + 200 * sky), g = Math.round(120 + 20 * sky), b = Math.round(220 - 170 * sky);
  return (
    <Svg w={w}>
      <rect x={0} y={0} width={800} height={600} rx={24} fill={`rgb(${r},${g},${b})`} opacity={0.35} />
      <rect x={0} y={330} width={800} height={140} fill="#7fb4ff" opacity={0.25} />
      <text x={20} y={320} fill={C.paper} fontFamily={BODY} fontWeight={700} fontSize={24} opacity={0.8}>atmosphere</text>
      <rect x={0} y={470} width={800} height={130} rx={0} fill="#1c3a2a" />
      <line x1={sx} y1={sy} x2={ox} y2={oy} stroke={C.spark} strokeWidth={8} strokeDasharray="14 10" />
      <circle cx={sx} cy={sy} r={40} fill={C.spark} />
      <circle cx={ox} cy={oy} r={12} fill={C.paper} />
      <text x={790} y={570} textAnchor="end" fill={C.paper} fontFamily={BODY} fontWeight={700} fontSize={30}>
        path through air: ×{(pathLen / 140).toFixed(1)}
      </text>
    </Svg>
  );
};

export const Illustration: React.FC<{ name: string; w: number }> = ({ name, w }) => {
  switch (name) {
    case "prism":
      return <Prism w={w} />;
    case "waves":
      return <Waves w={w} />;
    case "molecules":
      return <Molecules w={w} />;
    case "scatter":
      return <Scatter w={w} />;
    case "spectrum":
      return <Spectrum w={w} />;
    case "sunset":
      return <SunsetPath w={w} />;
    default: {
      const Comp = illustrations2[name];
      return Comp ? <Comp w={w} /> : null;
    }
  }
};
