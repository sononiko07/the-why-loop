import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const Svg: React.FC<{ children: React.ReactNode; w: number }> = ({ children, w }) => (
  <svg viewBox="0 0 800 600" width={w} height={(w * 600) / 800} style={{ overflow: "visible" }}>
    {children}
  </svg>
);
const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; opacity?: number }> = ({
  x, y, children, size = 28, color = C.paper, anchor = "start", opacity = 1,
}) => (
  <text x={x} y={y} fill={color} fontFamily={BODY} fontWeight={700} fontSize={size} textAnchor={anchor} opacity={opacity}>
    {children}
  </text>
);

// A water molecule: oxygen + two hydrogens at ~104.5 degrees
const H2O: React.FC<{ x: number; y: number; r: number; rot: number; charges?: boolean; o?: number }> = ({ x, y, r, rot, charges, o = 1 }) => {
  const a = (52 * Math.PI) / 180;
  const d = r * 1.25;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <circle cx={-Math.sin(a) * d} cy={Math.cos(a) * d} r={r * 0.6} fill="#e9eef5" />
      <circle cx={Math.sin(a) * d} cy={Math.cos(a) * d} r={r * 0.6} fill="#e9eef5" />
      <circle cx={0} cy={0} r={r} fill="#ff5a4a" />
      {charges ? (
        <>
          <text x={0} y={-r - 14} textAnchor="middle" fill={C.signal} fontFamily={BODY} fontWeight={700} fontSize={r * 0.9}>−</text>
          <text x={0} y={d + r * 1.5} textAnchor="middle" fill={C.spark} fontFamily={BODY} fontWeight={700} fontSize={r * 0.9}>+</text>
        </>
      ) : null}
    </g>
  );
};

const H2OBig: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: ease });
  return (
    <Svg w={w}>
      <g transform={`translate(400 260) scale(${pop})`}>
        <H2O x={0} y={0} r={90} rot={Math.sin(f / 25) * 6} charges />
      </g>
      <Label x={400} y={560} anchor="middle" size={30} color={C.muted}>oxygen side slightly −, hydrogen side slightly +</Label>
    </Svg>
  );
};

// Liquid jumble that locks into an open hexagonal lattice
const Lattice: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(f, [fps * 1, fps * 3.5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const pts: { x: number; y: number }[] = [];
  const R = 58;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cx = 220 + col * R * 1.5;
      const cy = 60 + row * R * Math.sqrt(3) + (col % 2) * (R * Math.sqrt(3)) / 2;
      pts.push({ x: cx, y: cy });
    }
  }
  return (
    <Svg w={w}>
      {t > 0.85
        ? pts.map((p, i) =>
            pts.slice(i + 1).map((q, j) =>
              Math.hypot(p.x - q.x, p.y - q.y) < R * 1.8 ? (
                <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={C.signal} strokeWidth={3} strokeDasharray="6 8" opacity={interpolate(t, [0.85, 1], [0, 0.7], clamp)} />
              ) : null,
            ),
          )
        : null}
      {pts.map((p, i) => {
        const jx = 80 + rnd(i) * 640 + Math.sin(f / 9 + i) * 20;
        const jy = 80 + rnd(i + 40) * 440 + Math.cos(f / 11 + i) * 20;
        const x = jx + (p.x - jx) * t;
        const y = jy + (p.y - jy) * t;
        const rot = (1 - t) * (f * 4 + i * 50) + t * (i % 2 ? 180 : 0);
        return <H2O key={i} x={x} y={y} r={16} rot={rot} />;
      })}
      <Label x={400} y={590} anchor="middle" size={30} color={t < 0.5 ? C.muted : C.signal}>
        {t < 0.5 ? "liquid: molecules crowd and tumble" : "ice: locked into open hexagons"}
      </Label>
    </Svg>
  );
};

// Microwave: field flips, molecules twist, heat rises
const Dipoles: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const flip = Math.sin(f / 4);
  const heat = interpolate(f, [0, 150], [0, 1], clamp);
  const glow = `rgba(255,${Math.round(140 - 80 * heat)},60,${0.1 + 0.25 * heat})`;
  return (
    <Svg w={w}>
      <rect x={60} y={90} width={680} height={420} rx={30} fill={glow} />
      <g transform={`translate(400 50)`}>
        <line x1={-120} y1={0} x2={120} y2={0} stroke={C.spark} strokeWidth={8} />
        <polygon points={flip > 0 ? "130,0 105,-16 105,16" : "-130,0 -105,-16 -105,16"} fill={C.spark} />
      </g>
      {Array.from({ length: 12 }).map((_, i) => (
        <H2O key={i} x={160 + (i % 4) * 160} y={170 + Math.floor(i / 4) * 140} r={22} rot={(flip > 0 ? 90 : -90) * Math.min(1, Math.abs(flip) * 1.5) + rnd(i) * 20 + Math.sin(f + i) * 6 * heat} />
      ))}
      <Label x={400} y={570} anchor="middle" size={30} color={C.paper}>field flips → molecules twist → heat</Label>
    </Svg>
  );
};

// Water cycle: evaporation leaves salt behind
const Cycle: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const salt = Math.min(40, Math.floor(f / 6));
  return (
    <Svg w={w}>
      <circle cx={700} cy={80} r={46} fill={C.spark} />
      <path d="M0 470 Q200 430 400 470 T800 470 L800 600 L0 600 Z" fill="#1f6fb2" />
      <path d="M40 470 L190 250 L330 470 Z" fill="#5b4a3a" />
      <ellipse cx={330} cy={110} rx={120} ry={46} fill="#e9eef5" opacity={0.9} />
      <ellipse cx={260} cy={120} rx={70} ry={36} fill="#e9eef5" opacity={0.9} />
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 460 - ((f * 3 + i * 40) % 300);
        return <circle key={`e${i}`} cx={520 + (i % 4) * 50} cy={y} r={7} fill="#8fd0ff" opacity={0.8} />;
      })}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 160 + ((f * 6 + i * 30) % 120);
        return <line key={`r${i}`} x1={200 + i * 16} y1={y} x2={196 + i * 16} y2={y + 14} stroke="#8fd0ff" strokeWidth={4} />;
      })}
      <path d="M230 330 Q300 420 420 450" stroke="#4fa8ff" strokeWidth={14} fill="none" />
      {Array.from({ length: salt }).map((_, i) => (
        <rect key={`s${i}`} x={420 + rnd(i) * 360} y={490 + rnd(i + 9) * 90} width={9} height={9} fill="#ffffff" opacity={0.9} transform={`rotate(45 ${424 + rnd(i) * 360} ${494 + rnd(i + 9) * 90})`} />
      ))}
      <Label x={560} y={200} size={26} color={C.signal}>water evaporates ↑</Label>
      <Label x={600} y={440} size={28} color={C.paper}>salt stays ↓</Label>
    </Svg>
  );
};

// Mars dust: orange scattered everywhere, blue pushed forward
const MarsDust: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const sunX = 60, sunY = 300;
  const dust = Array.from({ length: 7 }).map((_, i) => ({ x: 260 + i * 70, y: 200 + rnd(i) * 200 }));
  return (
    <Svg w={w}>
      <circle cx={sunX} cy={sunY} r={70} fill="#fff6d8" />
      {dust.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={26} fill="#b5532b" opacity={0.9} />
      ))}
      {Array.from({ length: 24 }).map((_, i) => {
        const t = f - i * 6;
        if (t < 0) return null;
        const blue = i % 3 === 0;
        const d = dust.at(i % dust.length)!;
        const speed = 10;
        const toD = Math.hypot(d.x - sunX, d.y - sunY) / speed;
        if (t < toD) {
          const p = t / toD;
          return <circle key={i} cx={sunX + (d.x - sunX) * p} cy={sunY + (d.y - sunY) * p} r={8} fill={blue ? "#3fa9ff" : "#ff8a3d"} />;
        }
        const spread = blue ? (rnd(i) - 0.5) * 0.35 : rnd(i) * Math.PI * 2;
        const base = Math.atan2(d.y - sunY, d.x - sunX);
        const a = blue ? base + spread : spread;
        const dd = (t - toD) * speed;
        if (dd > 420) return null;
        return <circle key={i} cx={d.x + Math.cos(a) * dd} cy={d.y + Math.sin(a) * dd} r={8} fill={blue ? "#3fa9ff" : "#ff8a3d"} />;
      })}
      <Label x={780} y={580} anchor="end" size={26} color={C.muted}>dust grains ≈ size of light waves</Label>
    </Svg>
  );
};

// GPS: satellites orbit and ping a phone
const Orbits: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const sats = Array.from({ length: 6 }).map((_, i) => {
    const tilt = (i % 3) * 60;
    const a = f / 70 + i * 1.05;
    const x = Math.cos(a) * 270, y = Math.sin(a) * 110;
    const r = (tilt * Math.PI) / 180;
    return { x: 400 + x * Math.cos(r) - y * Math.sin(r), y: 300 + x * Math.sin(r) + y * Math.cos(r), tilt };
  });
  return (
    <Svg w={w}>
      {[0, 60, 120].map((t) => (
        <ellipse key={t} cx={400} cy={300} rx={270} ry={110} fill="none" stroke={C.ring} strokeWidth={3} transform={`rotate(${t} 400 300)`} />
      ))}
      <circle cx={400} cy={300} r={120} fill="#1f6fb2" />
      <circle cx={400} cy={300} r={120} fill="none" stroke="#7fb4ff" strokeWidth={6} opacity={0.6} />
      <circle cx={430} cy={200} r={10} fill={C.spark} />
      {sats.map((s, i) => {
        const pulse = ((f + i * 10) % 40) / 40;
        return (
          <g key={i}>
            <line x1={s.x} y1={s.y} x2={s.x + (430 - s.x) * pulse} y2={s.y + (200 - s.y) * pulse} stroke={C.signal} strokeWidth={3} opacity={0.6} />
            <rect x={s.x - 16} y={s.y - 8} width={32} height={16} fill="#cfd8e3" />
            <rect x={s.x - 40} y={s.y - 5} width={20} height={10} fill="#3fa9ff" />
            <rect x={s.x + 20} y={s.y - 5} width={20} height={10} fill="#3fa9ff" />
          </g>
        );
      })}
    </Svg>
  );
};

// Trilateration: distance circles meet at one point
const Trilat: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const P = { x: 430, y: 330 };
  const S = [{ x: 180, y: 150 }, { x: 640, y: 170 }, { x: 330, y: 560 }];
  return (
    <Svg w={w}>
      <g transform="translate(110 80) scale(0.72)">
      {S.map((s, i) => {
        const R = Math.hypot(P.x - s.x, P.y - s.y);
        const g = interpolate(f, [i * 15, i * 15 + fps * 1.2], [0, 1], { ...clamp, easing: ease });
        return (
          <g key={i}>
            <circle cx={s.x} cy={s.y} r={R * g} fill="none" stroke={[C.signal, C.spark, "#ff7a6b"].at(i)} strokeWidth={4} />
            <rect x={s.x - 14} y={s.y - 8} width={28} height={16} fill="#cfd8e3" />
          </g>
        );
      })}
      <circle cx={P.x} cy={P.y} r={interpolate(f, [fps * 2, fps * 2.4], [0, 16], clamp)} fill={C.paper} />
      <Label x={P.x + 26} y={P.y + 10} size={40} opacity={interpolate(f, [fps * 2.2, fps * 2.6], [0, 1], clamp)}>you</Label>
      </g>
    </Svg>
  );
};

// Two clocks: the satellite one runs slightly fast
const Clocks: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const clock = (cx: number, label: string, rate: number, col: string) => {
    const a = (f * 6 * rate * Math.PI) / 180;
    return (
      <g>
        <circle cx={cx} cy={280} r={150} fill={C.night2} stroke={col} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => {
          const t = (i * 30 * Math.PI) / 180;
          return <line key={i} x1={cx + Math.sin(t) * 125} y1={280 - Math.cos(t) * 125} x2={cx + Math.sin(t) * 140} y2={280 - Math.cos(t) * 140} stroke={C.muted} strokeWidth={4} />;
        })}
        <line x1={cx} y1={280} x2={cx + Math.sin(a) * 120} y2={280 - Math.cos(a) * 120} stroke={col} strokeWidth={8} strokeLinecap="round" />
        <circle cx={cx} cy={280} r={10} fill={col} />
        <Label x={cx} y={490} anchor="middle" size={30} color={col}>{label}</Label>
      </g>
    );
  };
  return (
    <Svg w={w}>
      {clock(200, "on the ground", 1, C.signal)}
      {clock(600, "in orbit", 1.08, C.spark)}
      <Label x={400} y={570} anchor="middle" size={28} color={C.muted}>(speed-up exaggerated to make it visible)</Label>
    </Svg>
  );
};

// Atom: tiny nucleus, huge empty cloud
const Atom: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  return (
    <Svg w={w}>
      {[0, 60, 120].map((t, i) => (
        <g key={t} transform={`rotate(${t} 400 300)`}>
          <ellipse cx={400} cy={300} rx={260} ry={90} fill="none" stroke={C.ring} strokeWidth={4} />
          <circle cx={400 + Math.cos(f / 12 + i * 2) * 260} cy={300 + Math.sin(f / 12 + i * 2) * 90} r={12} fill={C.signal} />
        </g>
      ))}
      <circle cx={400} cy={300} r={6} fill={C.spark} />
      <Label x={420} y={290} size={24} color={C.spark}>nucleus</Label>
      <Label x={400} y={580} anchor="middle" size={30} color={C.muted}>almost all empty space</Label>
    </Svg>
  );
};

// 100 dots: what your atoms are
const Composition: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const groups = [
    { n: 62, c: C.paper, l: "Hydrogen 62" },
    { n: 24, c: "#ff5a4a", l: "Oxygen 24" },
    { n: 12, c: "#8fa3bf", l: "Carbon 12" },
    { n: 2, c: C.spark, l: "Everything else 2" },
  ];
  const colors: string[] = [];
  groups.forEach((g) => { for (let i = 0; i < g.n; i++) colors.push(g.c); });
  return (
    <Svg w={w}>
      {colors.map((c, i) => (
        <circle key={i} cx={70 + (i % 10) * 44} cy={70 + Math.floor(i / 10) * 44} r={interpolate(f, [i * 0.6, i * 0.6 + 8], [0, 16], clamp)} fill={c} />
      ))}
      {groups.map((g, i) => (
        <g key={i} opacity={interpolate(f, [40 + i * 10, 55 + i * 10], [0, 1], clamp)}>
          <circle cx={560} cy={150 + i * 80} r={16} fill={g.c} />
          <Label x={590} y={160 + i * 80} size={28}>{g.l}</Label>
        </g>
      ))}
      <Label x={70} y={560} size={26} color={C.muted}>out of every 100 atoms in your body</Label>
    </Svg>
  );
};


// Layers of the Sun with temperatures
const SunLayers: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const layers = [
    { r: 270, c: "rgba(255,240,200,0.12)", t: "Corona: 1-3 million °C", y: 40 },
    { r: 200, c: "#ffb347", t: "Surface: ~5,500 °C", y: 130 },
    { r: 150, c: "#ff8a1f", t: "", y: 0 },
    { r: 80, c: "#ffe066", t: "Core: ~15 million °C", y: 300 },
  ];
  return (
    <Svg w={w}>
      {layers.map((l, i) => (
        <circle key={i} cx={260} cy={300} r={l.r * interpolate(f, [i * 8, i * 8 + 20], [0, 1], { ...clamp, easing: ease })} fill={l.c} />
      ))}
      <circle cx={260} cy={300} r={80 + Math.sin(f / 6) * 4} fill="#fff4b0" opacity={0.6} />
      {layers.filter((l) => l.t).map((l, i) => (
        <g key={i} opacity={interpolate(f, [40 + i * 15, 55 + i * 15], [0, 1], clamp)}>
          <line x1={300 + (l.r - 10) * 0.7} y1={300 - (l.r - 10) * 0.7 + (i === 2 ? 0.7 * (l.r - 10) : 0)} x2={520} y2={l.y + 60} stroke={C.muted} strokeWidth={2} />
          <Label x={530} y={l.y + 70} size={22}>{l.t}</Label>
        </g>
      ))}
    </Svg>
  );
};

export const illustrations2: Record<string, React.FC<{ w: number }>> = {
  h2o: H2OBig,
  lattice: Lattice,
  dipoles: Dipoles,
  cycle: Cycle,
  marsdust: MarsDust,
  orbits: Orbits,
  trilat: Trilat,
  clocks: Clocks,
  atom: Atom,
  composition: Composition,
  sunlayers: SunLayers,
};
