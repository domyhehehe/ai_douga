import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

type DynamicBackgroundProps = {
    sectionIndex: number;
};

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ sectionIndex }) => {
    const frame = useCurrentFrame();

    // Define color palettes for each section to give them a unique feel
    const palettes = [
        ["#0f172a", "#1e293b", "#334155"], // intro (Slate)
        ["#1e1b4b", "#312e81", "#4338ca"], // classification (Indigo)
        ["#172554", "#1e3a8a", "#2563eb"], // evolution (Blue)
        ["#14532d", "#166534", "#15803d"], // investment_phase (Green)
        ["#365314", "#3f6212", "#4d7c0f"], // portfolio (Lime/Olive)
        ["#312e81", "#4c1d95", "#6d28d9"], // author_experience (Violet)
        ["#4a044e", "#701a75", "#a21caf"], // current_state (Fuchsia)
        ["#0891b2", "#06b6d4", "#22d3ee"], // conclusion (Cyan)
    ];

    const colors = palettes[sectionIndex % palettes.length];

    // Slow movement of the gradient
    const gradientMove = Math.sin(frame * 0.002) * 20;
    const gradientRotation = (frame * 0.05) % 360;

    return (
        <AbsoluteFill
            style={{
                background: `linear-gradient(${135 + gradientMove}deg, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%)`,
                overflow: "hidden",
            }}
        >
            {/* Dynamic Grid Pattern */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                    transform: `translateY(${frame * 0.2}px) perspective(500px) rotateX(20deg)`,
                    opacity: 0.3,
                }}
            />

            {/* Floating Orbs/Particles */}
            {Array.from({ length: 8 }).map((_, i) => {
                const speed = 0.1 + (i * 0.02);
                const y = (frame * speed * 2 + i * 150) % 1200 - 200;
                const x = ((i * 250) + Math.sin(frame * 0.005 + i) * 100) % 2100 - 100;
                const size = 100 + (i % 3) * 100;

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: x,
                            top: y,
                            width: size,
                            height: size,
                            borderRadius: "50%",
                            background: `radial-gradient(circle, ${colors[2]}22 0%, transparent 70%)`,
                            filter: "blur(20px)",
                            transform: `scale(${1 + Math.sin(frame * 0.01 + i) * 0.2})`,
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};
