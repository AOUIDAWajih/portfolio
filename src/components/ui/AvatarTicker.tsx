"use client";

import React from "react";
import "./avatar-ticker.css";

interface AvatarTickerProps {
  className?: string;
}

// Pastilles de technologies (à la place des avatars) : initiales + couleur de la marque.
const BADGES = [
  { text: "Py", name: "Python", bg: "#3776AB" },
  { text: "PT", name: "PyTorch", bg: "#EE4C2C" },
  { text: "TF", name: "TensorFlow", bg: "#FF6F00" },
  { text: "LC", name: "LangChain", bg: "#1C3C3C" },
  { text: "HF", name: "Hugging Face", bg: "#D9A800" },
  { text: "SQL", name: "SQL", bg: "#4169E1" },
];

function Track({ id, hidden = false }: { id: string; hidden?: boolean }) {
  return (
    <div
      className="flex items-center gap-1 sm:gap-1.5 pr-1 sm:pr-1.5 shrink-0"
      aria-hidden={hidden || undefined}
    >
      {BADGES.map((b) => (
        <div
          key={`${id}-${b.name}`}
          title={b.name}
          className="relative flex w-7 h-7 sm:w-8 sm:h-8 items-center justify-center rounded-full border-[1.5px] border-white shadow-xs shrink-0 text-[9px] sm:text-[10px] font-bold text-white"
          style={{ backgroundColor: b.bg }}
        >
          {b.text}
        </div>
      ))}
    </div>
  );
}

export default function AvatarTicker({ className = "" }: AvatarTickerProps) {
  return (
    <div className={`avatar-ticker-wrap flex flex-col gap-1 select-none ${className}`}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes avatarTickerScroll {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            .avatar-ticker-track {
              display: flex !important;
              width: max-content !important;
              animation: avatarTickerScroll 8s linear infinite !important;
              will-change: transform;
            }
            .avatar-ticker-wrap:hover .avatar-ticker-track {
              animation-play-state: paused !important;
            }
            @media (prefers-reduced-motion: reduce) {
              .avatar-ticker-track {
                animation: none !important;
              }
            }
          `,
        }}
      />

      <div
        className="relative w-[140px] sm:w-[150px] h-7 sm:h-8 overflow-hidden pointer-events-auto"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
        }}
      >
        <div className="avatar-ticker-track">
          <Track id="t1" />
          <Track id="t2" hidden />
        </div>
      </div>
    </div>
  );
}
