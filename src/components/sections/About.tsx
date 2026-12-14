"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useLang } from "@/lib/i18n";
import "./about-reveal.css";

export default function About() {
  const pinRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { t } = useLang();
  const expertise = [
    t("Machine Learning & Time-Series Forecasting (XGBoost, LSTM)", "Machine learning et prévision de séries temporelles (XGBoost, LSTM)"),
    t("NLP, LLMs & RAG Systems (LangChain, Hugging Face)", "NLP, LLM et systèmes RAG (LangChain, Hugging Face)"),
    t("Data Pipelines & APIs (Python, SQL, FastAPI, PostgreSQL)", "Pipelines de données et API (Python, SQL, FastAPI, PostgreSQL)"),
    t("MLOps & Deployment (Docker, GitLab CI/CD, GCP)", "MLOps et déploiement (Docker, GitLab CI/CD, GCP)"),
  ];

  useEffect(() => {
    const pinEl = pinRef.current;
    const maskEl = maskRef.current;
    const sectionEl = sectionRef.current;
    if (!pinEl || !maskEl || !sectionEl) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionPreference.matches) {
      // Accessibility fallback: keep mask fully open for reduced motion
      gsap.set(maskEl, { clipPath: "none", webkitClipPath: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      // Dynamic hypotenuse calculation ensuring the circle covers the viewport on all screen sizes
      const calculateMaxRadius = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        return Math.ceil(Math.hypot(w, h));
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top 78%",
          once: true, // Smooth single-play entrance so content is NEVER trapped with low visibility
        },
      });

      // 1. Iris / Circular mask expansion from 0px to full viewport coverage (entrance)
      tl.fromTo(
        maskEl,
        {
          clipPath: "circle(0px at 50% 50%)",
          webkitClipPath: "circle(0px at 50% 50%)",
        },
        {
          clipPath: () => `circle(${calculateMaxRadius()}px at 50% 50%)`,
          webkitClipPath: () => `circle(${calculateMaxRadius()}px at 50% 50%)`,
          ease: "power3.inOut",
          duration: 0.9,
          clearProps: "all",
          onComplete: () => {
            if (maskEl) {
              maskEl.style.clipPath = "none";
              maskEl.style.removeProperty("-webkit-clip-path");
            }
          },
        }
      );

      // 2. Text & Content Animation — triggers EVERY SINGLE TIME the user scrolls to About!
      const contentTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          toggleActions: "restart none restart none",
        },
      });

      contentTl
        .fromTo(
          ".about-heading-top",
          { y: 42, clipPath: "inset(0 0 100% 0)", opacity: 0 },
          {
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 0.75,
            ease: "power4.out",
            clearProps: "clipPath",
          }
        )
        .fromTo(
          ".about-heading-sub",
          { x: -32, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(
          ".about-signature",
          { x: -24, rotate: -4, opacity: 0, filter: "blur(6px)" },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.7,
            ease: "power3.out",
            clearProps: "filter",
          },
          "-=0.45"
        )
        .fromTo(
          ".about-surname",
          { letterSpacing: "0.14em", opacity: 0, y: 18 },
          {
            letterSpacing: "-0.02em",
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "expo.out",
            clearProps: "letterSpacing",
          },
          "-=0.5"
        )
        .fromTo(
          ".about-image",
          { y: 70, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          "-=0.55"
        )
        .fromTo(
          ".about-content > *",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".expertise-item",
          { x: 25, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: "power2.out" },
          "-=0.4"
        );
    }, pinRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pinRef} className="about-reveal-wrapper relative w-full pt-0 sm:pt-1 pb-6 sm:pb-10 bg-[#F5F5F0]">
      <div className="about-reveal-pin relative w-full flex items-center justify-center overflow-visible">
        {/* Circular Clip-Path Iris Mask */}
        <div ref={maskRef} className="about-circular-mask relative w-full flex items-center justify-center">
          {/* Inner About Section Component (100% Full Opacity & Unchanged) */}
          <section
            ref={sectionRef}
            id="about"
            className="relative z-20 w-[98%] max-w-[1050px] inset-x-0 mx-auto scroll-mt-28 sm:scroll-mt-36 bg-[#730e12] p-2.5 sm:p-4 md:p-5 rounded-[24px] sm:rounded-[36px] lg:rounded-[44px] overflow-hidden mt-0 mb-4 sm:mb-8 shadow-2xl"
          >
            <div className="relative mx-auto grid w-full grid-cols-1 overflow-hidden rounded-[20px] sm:rounded-[28px] bg-[#EEEFE5] lg:grid-cols-2">

              {/* Spiderweb Corner Graphic (Cleanly Cropped with Transparent BG) */}
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 z-20 pointer-events-none select-none">
                <Image
                  src="/images/spiderweb-corner.png"
                  alt="Spiderweb Heart Corner Accent"
                  width={96}
                  height={96}
                  priority
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain select-none pointer-events-none drop-shadow-[0_4px_14px_rgba(43,61,92,0.18)]"
                />
              </div>

              {/* LEFT SIDE - PORTRAIT */}
              <div className="relative flex min-h-[480px] sm:min-h-[540px] lg:min-h-[640px] xl:min-h-[680px] items-end justify-center lg:justify-start lg:pl-4 xl:pl-6 overflow-hidden">
                <h2 className="about-heading pointer-events-none absolute left-[4%] sm:left-[5%] top-[2%] sm:top-[3%] z-0 font-headline text-[clamp(75px,9.5vw,140px)] uppercase leading-[0.95] sm:leading-[0.98] tracking-tight text-[#a9231e]">
                  <span className="about-heading-top block">{t("ABOUT", "À PROPOS")}</span>
                  <span className="about-heading-sub block">{t("ME", "DE MOI")}</span>
                </h2>

                {/* Wrapper shifting photo left & down to shirt's bottom button */}
                <div className="relative z-10 flex items-end justify-center lg:justify-start w-full -translate-x-2 sm:-translate-x-4 lg:-translate-x-6 translate-y-12 sm:translate-y-16 lg:translate-y-20">
                  <div className="about-image group relative w-[92%] max-w-[320px] sm:max-w-[360px] lg:max-w-[400px]">
                    {/* Interactive 3D Zoom Forward & Rich Silhouette Shadow */}
                    <div className="relative w-full transition-all duration-500 ease-out origin-bottom cursor-pointer group-hover:scale-[1.03] group-hover:-translate-y-1 drop-shadow-[0_16px_28px_rgba(45,12,10,0.32)] sm:drop-shadow-[0_24px_38px_rgba(35,8,6,0.38)] group-hover:drop-shadow-[0_24px_36px_rgba(35,8,6,0.45)]">
                      <img src="/portrait-about.webp" alt="Wajih Aouida" className="aspect-[682/1024] w-full object-contain object-bottom" draggable={false} />
                      {/* Transparent Anti-Theft Shield: Blocks right-click, inspect-element image save, and drag-and-drop */}
                      <div
                        className="absolute inset-0 z-20 pointer-events-auto select-none"
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - CONTENT */}
              <div className="about-content flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-8 lg:py-10 xl:px-12 xl:py-12">
                {/* SECTION NUMBER */}
                <span className="font-headline text-xl sm:text-2xl font-black text-[#a9231e]">
                  02
                </span>

                {/* NAME */}
                <div className="mt-4 sm:mt-5">
                  <p className="about-signature font-signature text-4xl sm:text-5xl text-[#b32924] leading-none mb-1">
                    Wajih
                  </p>

                  <h2 className="about-surname font-headline text-3xl sm:text-4xl xl:text-5xl uppercase leading-[0.95] tracking-tight text-[#26352A]">
                    AOUIDA
                  </h2>
                </div>

                {/* DESCRIPTION */}
                <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base leading-[1.75] text-[#3A4B3D]">
                  {t(
                    "I am a data scientist and AI engineer based in Paris, with a Master in MIASHS. I build machine learning models, LLM and RAG applications and the data pipelines that carry them to production, from predictive maintenance on sensor data to a Kaggle-winning medical summarizer.",
                    "Je suis data scientist et ingénieur IA, basé à Paris, titulaire d'un master MIASHS. Je conçois des modèles de machine learning, des applications LLM et RAG et les pipelines de données qui les mènent en production, de la maintenance prédictive sur données capteurs à un résumeur médical classé 1er sur Kaggle.",
                  )}
                </p>

                {/* EXPERTISE */}
                <div className="mt-6 sm:mt-8">
                  <h3 className="mb-3 sm:mb-4 text-lg sm:text-xl font-extrabold text-[#26352A]">
                    {t("Core Expertise", "Domaines d'expertise")}
                  </h3>

                  <ul className="space-y-3">
                    {expertise.map((item, index) => (
                      <li
                        key={index}
                        className="expertise-item flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#26352A]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-[#a9231e]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
