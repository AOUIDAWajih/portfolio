"use client";

import React, { forwardRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import "./devpass.css";

interface DevPassCardProps {
  className?: string;
  style?: React.CSSProperties;
}

export const DevPassCard = forwardRef<HTMLDivElement, DevPassCardProps>(
  ({ className = "", style }, ref) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const { t } = useLang();

    const toggleFlip = (e: React.MouseEvent) => {
      // Allow clicking links without flipping
      if ((e.target as HTMLElement).closest("a")) return;
      setIsFlipped((prev) => !prev);
    };

    return (
      <div
        ref={ref}
        style={style}
        className={`devpass-wrapper ${className}`}
        onClick={toggleFlip}
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? t("Flip to pass front", "Retourner vers le recto") : t("Flip to developer credentials back", "Retourner vers le verso")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
      >
        <div className={`ticket-flipper ${isFlipped ? "is-flipped" : ""}`}>
          
          {/* Flip Hint Pill */}
          <div className="t-flip-hint">
            <span>{isFlipped ? "VIEW FRONT" : "CLICK TO FLIP"}</span>
            <span>↺</span>
          </div>

          {/* ========================================================
              FACE 1: FRONT VIP CONFERENCE PASS
              ======================================================== */}
          <div className="ticket-face ticket-front">
            <div className="ticket">
              {/* Top Main Section */}
              <div className="t-main">
                <div className="t-content">
                  <div className="t-header">
                    <div className="t-logo">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      W A J I H
                    </div>
                    <div className="t-type">{t("Dev Pass", "Pass Dev")}</div>
                  </div>

                  <div className="t-title">
                    Hello<br />World &apos;26
                  </div>
                  <div className="t-subtitle">{t("Data & AI Pass", "Pass Data & IA")}</div>

                  <div className="t-details">
                    <div className="t-detail-item">
                      <span className="t-label">{t("Name", "Nom")}</span>
                      <span className="t-value">Wajih Aouida</span>
                    </div>
                    <div className="t-detail-item">
                      <span className="t-label">Date</span>
                      <span className="t-value">2026</span>
                    </div>
                    <div className="t-detail-item">
                      <span className="t-label">{t("Venue", "Lieu")}</span>
                      <span className="t-value">Paris, France</span>
                    </div>
                    <div className="t-detail-item">
                      <span className="t-label">{t("Gateway", "Porte")}</span>
                      <span className="t-value">Sector OG</span>
                    </div>
                  </div>
                </div>

                {/* Perforation Cut / Notch */}
                <div
                  className="t-perforation"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    transform: "translateY(50%)",
                  }}
                >
                  <div className="t-perf-line" />
                </div>
              </div>

              {/* Bottom Stub / Barcode Section */}
              <div className="t-stub">
                <div className="t-barcode-container">
                  <div className="t-barcode" />
                  <div className="t-barcode-id">WA-26-PARIS-DEV</div>
                </div>
                <div className="t-admit">
                  <div className="t-admit-text">{t("Seat", "Place")}</div>
                  <div className="t-admit-num">W</div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================
              FACE 2: BACK DEVELOPER CREDENTIALS & NFC HUD
              ======================================================== */}
          <div className="ticket-face ticket-back">
            <div className="ticket h-full">
              <div className="t-back-main">
                <div className="t-content">
                  
                  {/* Security Clearance Header */}
                  <div className="t-back-header">
                    <div className="t-back-badge">
                      <span className="t-back-led" />
                      <span>CLEARANCE // LVL-05 ROOT</span>
                    </div>
                    <span className="font-mono text-[9px] text-white/50 tracking-wider">
                      SPEC-HUD v2.6
                    </span>
                  </div>

                  {/* Simulated Contactless NFC Chip */}
                  <div className="t-nfc-chip">
                    <div className="t-chip-graphic">
                      <div className="t-chip-line h" />
                      <div className="t-chip-line v1" />
                      <div className="t-chip-line v2" />
                    </div>
                    <div className="t-nfc-info">
                      <span className="t-nfc-title">SMARTPASS NFC // 13.56 MHz</span>
                      <span className="t-nfc-sub">ISO/IEC 14443-A ENCRYPTED</span>
                    </div>
                  </div>

                  {/* Developer System Specs */}
                  <div className="t-back-specs">
                    <div className="t-spec-row">
                      <span className="t-spec-key">{t("PRIMARY ROLE", "RÔLE PRINCIPAL")}</span>
                      <span className="t-spec-val text-[#d9ff5c]">{t("Data Scientist & AI Eng.", "Data scientist & ing. IA")}</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">{t("CODENAME", "NOM DE CODE")}</span>
                      <span className="t-spec-val">Wajih // WA-26</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">{t("CORE TOOLCHAIN", "OUTILS")}</span>
                      <span className="t-spec-val">PyTorch · LangChain · FastAPI</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">{t("DOMAIN", "DOMAINE")}</span>
                      <span className="t-spec-val">NLP · LLM · RAG Agents</span>
                    </div>
                    <div className="t-spec-row">
                      <span className="t-spec-key">{t("STATUS", "STATUT")}</span>
                      <span className="t-spec-val text-[#40c463]">{t("● ACTIVE PRODUCTION", "● EN PRODUCTION")}</span>
                    </div>
                  </div>

                  {/* Companion Mascot Cyber Avatar */}
                  <div className="t-mascot-container mt-3 flex items-center justify-center">
                    <div className="relative group/cat flex items-center justify-center">
                      {/* Ambient Cyber Aura Glow */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7c3aed]/25 via-[#ff70a6]/25 to-[#d9ff5c]/20 blur-md pointer-events-none scale-90 group-hover/cat:scale-115 transition-transform duration-300" />
                      
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                        <Image
                          src="/devpass-cat.png"
                          alt={t("DevPass Companion Mascot", "Mascotte du DevPass")}
                          width={120}
                          height={120}
                          className="object-contain w-full h-full drop-shadow-[0_0_8px_rgba(255,255,255,0.45)] drop-shadow-[0_4px_16px_rgba(124,58,237,0.35)] transition-transform duration-300 group-hover/cat:scale-105"
                          priority
                        />
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }
);

DevPassCard.displayName = "DevPassCard";

export default DevPassCard;
