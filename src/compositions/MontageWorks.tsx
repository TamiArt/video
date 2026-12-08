import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const MontageWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 110, mass: 0.8 } });
  const x = interpolate(frame, [0, 149], [-230, 230], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rotation = interpolate(frame, [0, 149], [0, 360]);

  return (
    <AbsoluteFill style={{
      backgroundColor: "#f3eee6",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
      overflow: "hidden"
    }}>
      <Audio src={staticFile("tone.wav")} volume={0.22} />
      <AbsoluteFill style={{
        background: "radial-gradient(circle at 50% 42%, #fffaf2 0%, #f3eee6 58%, #e7ded2 100%)"
      }} />
      <div style={{
        position: "absolute",
        width: 570,
        height: 570,
        borderRadius: "50%",
        border: "1px solid rgba(93, 72, 56, 0.18)",
        transform: `scale(${0.86 + enter * 0.14})`
      }} />
      <div style={{
        position: "absolute",
        width: 330,
        height: 330,
        borderRadius: "50%",
        background: "linear-gradient(145deg, #c28b68, #87553e)",
        boxShadow: "0 28px 80px rgba(89, 56, 39, 0.22)",
        transform: `translateX(${x}px) rotate(${rotation}deg) scale(${0.65 + enter * 0.35})`
      }}>
        <div style={{
          position: "absolute",
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "#f3d8bd",
          top: 48,
          left: 54,
          opacity: 0.9
        }} />
      </div>
      <div style={{
        position: "absolute",
        top: "68%",
        width: "100%",
        textAlign: "center",
        color: "#382a23",
        fontSize: 92,
        fontWeight: 700,
        letterSpacing: "-3px",
        opacity: interpolate(frame, [12, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px)`
      }}>
        Монтаж работает
      </div>
      <div style={{
        position: "absolute",
        bottom: 116,
        color: "#8a7464",
        fontSize: 24,
        letterSpacing: 7,
        textTransform: "uppercase"
      }}>
        TAMIART · VIDEO TEST
      </div>
    </AbsoluteFill>
  );
};
