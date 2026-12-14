"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, isReducedMotion } from "@/lib/gsap";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { attachHeadingTilt } from "@/lib/useHeadingTilt";
import { useLang } from "@/lib/i18n";
import BotanicalLeafAccent from "@/components/ui/BotanicalLeafAccent";
import AbstergoLoader from "@/components/ui/AbstergoLoader";

interface SkillItem {
  name: string;
  iconSlug: string;
  color?: string;
}

const ROWS: { items: SkillItem[] }[] = [
  {
    items: [
      { name: "Python", iconSlug: "python/3776AB" },
      { name: "PyTorch", iconSlug: "pytorch/EE4C2C" },
      { name: "TensorFlow", iconSlug: "tensorflow/FF6F00" },
      { name: "Keras", iconSlug: "keras/D00000" },
      { name: "scikit-learn", iconSlug: "scikitlearn/F7931E" },
      { name: "Pandas", iconSlug: "pandas/150458" },
      { name: "NumPy", iconSlug: "numpy/013243" },
      { name: "SciPy", iconSlug: "scipy/8CAAE6" },
    ],
  },
  {
    items: [
      { name: "LangChain", iconSlug: "langchain/1C3C3C" },
      { name: "Hugging Face", iconSlug: "huggingface/FFD21E" },
      { name: "Mistral", iconSlug: "mistralai/FA520F" },
      { name: "spaCy", iconSlug: "spacy/09A3D5" },
      { name: "Streamlit", iconSlug: "streamlit/FF4B4B" },
      { name: "FastAPI", iconSlug: "fastapi/009688" },
      { name: "Flask", iconSlug: "flask/000000" },
      { name: "R", iconSlug: "r/276DC3" },
    ],
  },
  {
    items: [
      { name: "PostgreSQL", iconSlug: "postgresql/4169E1" },
      { name: "Hadoop", iconSlug: "apachehadoop/66CCFF" },
      { name: "Google Cloud", iconSlug: "googlecloud/4285F4" },
      { name: "Docker", iconSlug: "docker/2496ED" },
      { name: "GitLab CI/CD", iconSlug: "gitlab/FC6D26" },
      { name: "Jupyter", iconSlug: "jupyter/F37626" },
      { name: "Kaggle", iconSlug: "kaggle/20BEFF" },
      { name: "Git & GitHub", iconSlug: "github/181717" },
    ],
  },
];

// Lightweight CSS-composited skill capsule (avoids 72 per-item GSAP loops and backdrop-blur layers)
function SkillCapsule({ item }: { item: SkillItem }) {
  return (
    <div className="flex-shrink-0 flex items-center gap-2.5 sm:gap-3.5 md:gap-4 px-4 sm:px-6 md:px-7 py-2.5 sm:py-3.5 md:py-4 bg-[#EEEFE5]/95 hover:bg-[#EEEFE5] border border-[#87977A]/25 hover:border-[#87977A]/60 rounded-full transition-all duration-200 hover:-translate-y-1 group relative overflow-hidden shadow-xs hover:shadow-lg hover:shadow-[#26352A]/10 select-none cursor-pointer">
      {/* Tech Icon */}
      <div className="relative z-10 w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 flex-shrink-0">
        <Image
          src={`https://cdn.simpleicons.org/${item.iconSlug}`}
          alt={item.name}
          width={32}
          height={32}
          unoptimized
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 pointer-events-none select-none"
        />
      </div>

      {/* Tech Name */}
      <span className="relative z-10 font-bold text-sm sm:text-lg md:text-2xl uppercase tracking-tight text-[#26352A]/85 group-hover:text-[#26352A] transition-colors duration-300 whitespace-nowrap">
        {item.name}
      </span>

      {/* Subtle hover accent fill */}
      <div className="absolute inset-0 bg-[#87977A]/[0.06] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
}

export default function Skills() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  usePauseOffscreenAnimation(sectionRef);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const sectionEl = sectionRef.current;
      const row1El = row1Ref.current;
      const row2El = row2Ref.current;
      const row3El = row3Ref.current;
      if (!sectionEl || !row1El || !row2El || !row3El) return;

      // ========================================================
      // SCROLL-DRIVEN STREAM MOVEMENT (Moves smoothly on scroll!)
      // ========================================================
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      const setupRow = (el: HTMLElement, dir: "left" | "right") => {
        const w = el.scrollWidth / 3;
        gsap.set(el, { x: -w });
        tl.to(
          el,
          {
            x: dir === "left" ? `-=${w * 0.45}` : `+=${w * 0.45}`,
            ease: "none",
          },
          0
        );
      };

      setupRow(row1El, "left");
      setupRow(row2El, "right");
      setupRow(row3El, "left");

      // Scroll-Triggered Entrance Animation for Skills Header (Matching About Me & Selected Works)
      const headerEl = sectionEl.querySelector<HTMLElement>(".skills-header-wrap");
      if (headerEl) {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: headerEl,
            start: "top 92%",
            toggleActions: "restart none restart none",
          },
        });

        headerTl
          .fromTo(
            ".skills-loader",
            { scale: 0.6, opacity: 0, rotate: -30 },
            { scale: 1, opacity: 1, rotate: 0, duration: 0.65, ease: "back.out(1.7)", clearProps: "all" }
          )
          .fromTo(
            ".skills-letter-char",
            {
              y: 44,
              rotateX: -75,
              opacity: 0,
              transformPerspective: 700,
              transformOrigin: "50% 100%",
            },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.055,
              ease: "back.out(1.6)",
              clearProps: "all",
            },
            "-=0.25"
          )
          .fromTo(
            ".skills-underline-bar",
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.65, ease: "power3.out", clearProps: "all" },
            "-=0.25"
          )
          .fromTo(
            ".skills-subtitle",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: "power3.out", clearProps: "all" },
            "-=0.35"
          );
      }

      // 3D Mouse Parallax Tilt on Heading (shared quickTo utility)
      const headingEl = sectionEl.querySelector<HTMLElement>(".skills-hero-heading");
      return attachHeadingTilt(headingEl, 16);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full h-auto min-h-screen py-20 md:py-24 bg-gradient-to-b from-[#F5F5F0] via-[#EEEFE5]/60 to-[#F5F5F0] overflow-hidden scroll-mt-24 flex flex-col justify-center"
    >
      {/* ========================================================
          BOTANICAL ACCENTS: Subtle Sage Washes & Delicate Leaf Corner Art
          Pure vector, ultra-crisp, no heavy image files
          ======================================================== */}
      {/* Soft Ambient Corner Glows */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#87977A]/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#DCE8D3]/[0.15] rounded-full blur-3xl pointer-events-none" />

      {/* Delicate Botanical Watercolor Corner Leaves */}
      <BotanicalLeafAccent position="top-left" size={260} opacity={0.8} />
      <BotanicalLeafAccent position="bottom-right" size={290} opacity={0.85} />

      <div
        ref={containerRef}
        className="w-full h-full flex flex-col items-center justify-start md:justify-center py-16 sm:py-20 md:py-0 [perspective:1500px] overflow-hidden relative z-10"
      >
        {/* ========================================================
            HERO-THEMED HEADER: Live Availability Tag & Display Title (Animated)
            ======================================================== */}
        <div className="skills-header-wrap relative z-20 w-full mb-8 sm:mb-12 md:mb-14 px-4 flex flex-col items-center text-center [perspective:1000px]">


          {/* Display Title + Abstergo Loader Container */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-7 mb-1">
            <div className="skills-loader shrink-0 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95">
              <AbstergoLoader
                primary="#26352A"
                secondary="rgba(135, 151, 122, 0.4)"
                className="scale-90 sm:scale-100 md:scale-110"
              />
            </div>
            <h2
              aria-label={t("Skills", "Compétences")}
              className="skills-hero-heading font-dm-serif text-6xl sm:text-8xl md:text-9xl lg:text-[108px] text-[#26352A] tracking-[-0.02em] leading-none select-none cursor-default"
            >
              <span className="inline-flex overflow-hidden py-2 px-3">
                {t("Skills", "Compétences").split("").map((ch, idx) => (
                  <span
                    key={idx}
                    className="skills-letter-char inline-block will-change-transform italic font-normal text-[#5A6E52] drop-shadow-[0_2px_15px_rgba(90,110,82,0.25)]"
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </h2>
          </div>

          {/* Muted Sage Accent Underline Bar with Smooth Center Expansion */}
          <div className="skills-underline-bar w-16 sm:w-24 h-1 sm:h-1.5 bg-[#87977A] mt-3 md:mt-4 rounded-full origin-center" />

          {/* Tagline */}
          <p className="skills-subtitle text-[#737D70] max-w-xl text-center text-xs sm:text-sm font-mono tracking-wider uppercase leading-relaxed mt-4">
            {t("Machine Learning, NLP, LLMs & RAG · Python, SQL & MLOps", "Machine learning, NLP, LLM et RAG · Python, SQL et MLOps")}
          </p>
        </div>

        {/* ========================================================
            3 OPPOSING SCROLL-DRIVEN STREAM ROWS (Moves on Scroll!)
            ======================================================== */}
        <div className="relative z-10 w-full flex flex-col gap-3 sm:gap-4 md:gap-5">
          {ROWS.map((row, rowIdx) => {
            const rowRef = rowIdx === 0 ? row1Ref : rowIdx === 1 ? row2Ref : row3Ref;
            // Triplicate items for seamless infinite scroll span
            const duplicatedItems = [...row.items, ...row.items, ...row.items];

            return (
              <div
                key={rowIdx}
                ref={rowRef}
                className="flex gap-3 sm:gap-4 md:gap-5 px-4 md:px-6 w-fit whitespace-nowrap will-change-transform"
              >
                {duplicatedItems.map((item, itemIdx) => (
                  <SkillCapsule
                    key={`${rowIdx}-${item.name}-${itemIdx}`}
                    item={item}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
