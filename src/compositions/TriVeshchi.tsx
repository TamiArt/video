import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ink = "#303438";
const blue = "#78909e";
const ochre = "#c98b4b";
const paper = "#fbfaf7";

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const reveal = (frame: number, start: number, duration = 30) =>
  interpolate(frame, [start, start + duration], [0, 1], clamp);

const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], clamp);

const pathReveal = (progress: number) => ({
  strokeDasharray: 1,
  strokeDashoffset: 1 - progress,
});

const MugSketch: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 500 500" width="100%" height="100%">
    <path d="M90 185 C95 155 365 150 385 184 L365 370 C355 415 135 420 115 370 Z" fill="#d7d0c3" fillOpacity={progress * 0.58}/>
    <path d="M92 185 C95 155 365 150 385 184 L365 370 C355 415 135 420 115 370 Z" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={pathReveal(progress)}/>
    <path d="M380 220 C475 185 480 345 370 335" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" pathLength={1} style={pathReveal(progress)}/>
    <path d="M390 235 C440 220 445 315 378 312" fill="none" stroke={blue} strokeWidth="9" strokeLinecap="round" pathLength={1} style={pathReveal(progress)}/>
    <ellipse cx="238" cy="184" rx="147" ry="30" fill="#f5eee2" fillOpacity={progress}/>
    <ellipse cx="238" cy="184" rx="147" ry="30" fill="none" stroke={ink} strokeWidth="7" pathLength={1} style={pathReveal(progress)}/>
    <ellipse cx="238" cy="184" rx="126" ry="19" fill="#76533c" fillOpacity={progress}/>
    <path d="M128 225 L145 360 M155 230 L170 390 M300 225 L282 385 M325 220 L310 365" stroke={ochre} strokeWidth="12" strokeLinecap="round" opacity={progress * 0.52}/>
    <path d="M115 390 Q238 425 365 389" fill="none" stroke={blue} strokeWidth="8" strokeLinecap="round" pathLength={1} style={pathReveal(progress)}/>
    <path d="M208 112 Q190 80 215 58 M255 112 Q280 80 258 48" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" opacity={progress * 0.65}/>
    <path d="M60 420 L115 405 M395 405 L450 425 M76 150 L105 136" stroke={blue} strokeWidth="5" strokeLinecap="round" opacity={progress * 0.8}/>
  </svg>
);

const PhotoSketch: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 500 500" width="100%" height="100%">
    <g transform="rotate(-7 250 250)">
      <rect x="88" y="55" width="320" height="390" rx="4" fill="#fffefa" fillOpacity={progress}/>
      <rect x="88" y="55" width="320" height="390" rx="4" fill="none" stroke={ink} strokeWidth="7" pathLength={1} style={pathReveal(progress)}/>
      <rect x="115" y="83" width="266" height="260" fill="#dce4e5" fillOpacity={progress}/>
      <path d="M115 235 L190 165 L240 210 L300 145 L381 220 L381 343 L115 343 Z" fill="#b8b7a9" fillOpacity={progress * 0.95}/>
      <path d="M115 260 Q180 225 245 260 T381 255 L381 343 L115 343 Z" fill={blue} fillOpacity={progress}/>
      <path d="M115 283 Q180 270 245 289 T381 280" fill="none" stroke="#f4eee2" strokeWidth="8" opacity={progress}/>
      <path d="M115 83 H381 V343 H115 Z" fill="none" stroke={ink} strokeWidth="6" pathLength={1} style={pathReveal(progress)}/>
      <path d="M125 366 L265 366 M125 388 L330 388" stroke={ochre} strokeWidth="7" strokeLinecap="round" opacity={progress * 0.8}/>
    </g>
    <path d="M55 80 L83 52 M420 390 L448 420 M60 430 L90 450" stroke={blue} strokeWidth="5" strokeLinecap="round" opacity={progress * 0.75}/>
  </svg>
);

const KeepsakeSketch: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 500 500" width="100%" height="100%">
    <path d="M95 95 C160 15 270 30 335 90 S430 165 390 215" fill="none" stroke={ochre} strokeWidth="8" strokeLinecap="round" pathLength={1} style={pathReveal(progress)}/>
    <path d="M390 215 C355 245 310 220 285 255" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" pathLength={1} style={pathReveal(progress)}/>
    <circle cx="250" cy="290" r="112" fill="#d7a15d" fillOpacity={progress * 0.65}/>
    <circle cx="250" cy="290" r="112" fill="none" stroke={ink} strokeWidth="8" pathLength={1} style={pathReveal(progress)}/>
    <circle cx="250" cy="290" r="91" fill="none" stroke="#f7e3bd" strokeWidth="5" pathLength={1} style={pathReveal(progress)}/>
    <path d="M250 210 L270 270 L330 290 L270 310 L250 370 L230 310 L170 290 L230 270 Z" fill="#f5e7cb" fillOpacity={progress}/>
    <path d="M250 210 L270 270 L330 290 L270 310 L250 370 L230 310 L170 290 L230 270 Z" fill="none" stroke={ink} strokeWidth="6" strokeLinejoin="round" pathLength={1} style={pathReveal(progress)}/>
    <circle cx="250" cy="290" r="12" fill={ink} opacity={progress}/>
    <path d="M215 92 Q250 65 285 92" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" opacity={progress}/>
    <path d="M100 390 L150 410 M365 395 L420 375 M90 160 L65 180" stroke={ochre} strokeWidth="7" strokeLinecap="round" opacity={progress * 0.75}/>
  </svg>
);

const Caption: React.FC<{ frame: number; start: number; end: number; children: React.ReactNode }> = ({ frame, start, end, children }) => (
  <div style={{
    position: "absolute",
    top: 210,
    left: 74,
    right: 74,
    textAlign: "center",
    color: ink,
    fontSize: 58,
    lineHeight: 1.18,
    fontWeight: 700,
    letterSpacing: -1.8,
    opacity: fade(frame, start, end),
    transform: `translateY(${interpolate(frame, [start, start + 12], [24, 0], clamp)}px)`,
    textShadow: "0 2px 0 rgba(255,255,255,.45)",
  }}>{children}</div>
);

export const TriVeshchi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mug = reveal(frame, 175, 36);
  const photo = reveal(frame, 245, 34);
  const keepsake = reveal(frame, 315, 34);
  const final = reveal(frame, 540, 24);
  const marker = interpolate(frame, [0, 120, 720], [0.15, 1, 0.85], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: paper, overflow: "hidden", fontFamily: "Arial, sans-serif" }}>
      <Audio src={staticFile("reel-audio.wav")} volume={1}/>
      <AbsoluteFill style={{ opacity: 0.45, background: "radial-gradient(ellipse at 50% 45%, #ffffff 0%, #fbfaf7 62%, #f2eee7 100%)" }}/>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1080 1920">
        <path d="M70 500 Q210 470 350 500 M730 420 Q870 390 1000 420 M60 1450 Q210 1480 350 1450" fill="none" stroke={ochre} strokeWidth="9" strokeLinecap="round" opacity={marker * 0.22}/>
        <path d="M850 820 L980 790 M95 870 L210 845 M770 1510 L980 1485" fill="none" stroke={blue} strokeWidth="8" strokeLinecap="round" opacity={marker * 0.2}/>
      </svg>

      <Caption frame={frame} start={0} end={92}>Тебя можно узнать<br/>по трём вещам.</Caption>
      <Caption frame={frame} start={92} end={180}>Не по одежде.<br/>Не по любимой музыке.</Caption>
      <Caption frame={frame} start={180} end={400}>А по тому, что ты хранишь,<br/>хотя другим это кажется обычным.</Caption>
      <Caption frame={frame} start={400} end={555}>Любимая чашка.<br/>Старая фотография.<br/>Маленькая вещь с историей.</Caption>

      <div style={{
        position: "absolute", left: 275, top: 560, width: 530, height: 530,
        opacity: mug, transform: `translateY(${(1 - mug) * 38 - final * 220}px) scale(${1 - final * 0.28}) rotate(${(1 - mug) * -5}deg)`, transformOrigin: "center top",
      }}><MugSketch progress={mug}/></div>
      <div style={{
        position: "absolute", left: 55, top: 990, width: 460, height: 460,
        opacity: photo, transform: `translateX(${(1 - photo) * -35}px) translateY(${-final * 220}px) scale(${1 - final * 0.28}) rotate(${(1 - photo) * -4}deg)`, transformOrigin: "center top",
      }}><PhotoSketch progress={photo}/></div>
      <div style={{
        position: "absolute", right: 35, top: 1120, width: 420, height: 420,
        opacity: keepsake, transform: `translateY(${(1 - keepsake) * 42 - final * 220}px) scale(${(0.9 + keepsake * 0.1) * (1 - final * 0.28)})`, transformOrigin: "center top",
      }}><KeepsakeSketch progress={keepsake}/></div>

      <div style={{
        position: "absolute", top: 1515, left: 80, right: 80, textAlign: "center",
        opacity: final, transform: `translateY(${(1 - final) * 28}px)`,
      }}>
        <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 800, letterSpacing: -2.5, color: ink }}>ТРИ ВЕЩИ — ЭТО ТЫ</div>
        <div style={{ width: 480, height: 10, background: ochre, borderRadius: 20, margin: "20px auto 24px", transform: `scaleX(${final})` }}/>
        <div style={{ fontSize: 48, lineHeight: 1.15, fontWeight: 700, color: ink }}>Напиши «ТРИ»<br/>в комментариях</div>
        <div style={{ marginTop: 24, fontSize: 26, letterSpacing: 8, color: "#77736c" }}>TAMIART</div>
      </div>
    </AbsoluteFill>
  );
};
