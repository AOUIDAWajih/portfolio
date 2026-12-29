"use client";

import React, { useState, useRef, useEffect } from "react";
import { gsap, useGSAP, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { attachHeadingTilt } from "@/lib/useHeadingTilt";
import { useLang } from "@/lib/i18n";
import { projectsFr } from "@/lib/data.fr";
import SharinganLoader from "@/components/ui/SharinganLoader";
import Image from "next/image";
import { GithubIcon } from "@/components/ui/GithubIcon";
import {
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Activity,
  Cpu,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface ProjectShowcase {
  id: number;
  categoryNumber: string;
  tag: string;
  categoryBadge: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { value: string; label: string; icon: string }[];
  pills: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string | null;
  bgGradient: string;
  watermarkText: string;
  innerGlow: string;
  accentBadgeColor: string;
  mockupImage?: string;
  mockupType?: "dashboard" | "mobile" | "laptop";
  hudChips: { title: string; subtitle: string; status: "success" | "live" | "metric" }[];
  marqueeItems: string[];
}

const PROJECT_SHOWCASES: ProjectShowcase[] = [
  {
    id: 11,
    categoryNumber: "01",
    tag: "Computer Vision · Full-Stack",
    categoryBadge: "LIVE DEMO",
    title: "Industrial Vision AI",
    subtitle: "AI Visual Inspection of Metal Parts",
    description:
      "Upload a photo of a metal nut: the app outlines and measures the anomalies, then decides whether the part is conforming, non-conforming or needs a manual review, with a PDF report. The model learned from defect-free parts only (PatchCore) and runs on CPU without PyTorch. Test results are published with their limits. Sample photos: MVTec AD, CC BY-NC-SA 4.0.",
    metrics: [
      { value: "0 / 48", label: "Defects missed (59 test images)", icon: "shield" },
      { value: "0.984", label: "Pixel AUROC (same test set)", icon: "activity" },
    ],
    pills: ["Anomaly Detection", "ONNX", "Quality Control"],
    techStack: ["PyTorch", "ONNX Runtime", "OpenCV", "FastAPI", "PostgreSQL", "React", "Playwright", "Docker"],
    githubUrl: "https://github.com/AOUIDAWajih/industrial-vision-ai",
    liveUrl: "https://industrial-vision-ai.vercel.app",
    mockupImage: "/project-industrial-vision.webp",
    bgGradient: "from-[#1a2350] via-[#17181f] to-[#0c0d12]",
    watermarkText: "INSPECTION",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(255,191,0,0.24),transparent_70%)]",
    accentBadgeColor: "#ffbf00",
    hudChips: [
      { title: "Defects located", subtitle: "Outline, heat map, measurements", status: "live" },
      { title: "Explained decision", subtitle: "Model output and quality rules apart", status: "success" },
    ],
    marqueeItems: ["INDUSTRIAL VISION", "PATCHCORE", "ONNX", "OPENCV", "FASTAPI", "REACT"],
  },
  {
    id: 8,
    categoryNumber: "02",
    tag: "RAG · MLOps · Full-Stack",
    categoryBadge: "PRODUCTION AI",
    title: "AIFlow",
    subtitle: "Production AI Platform for Customer Support",
    description:
      "Users import their documents and the AI answers with cited sources, classifies tickets (category, sentiment, priority), drafts replies that a human approves, and hands unclear cases to a person. Retrieval and classification are measured on evaluation sets, with the limits published in the app.",
    metrics: [
      { value: "0.958", label: "Recall@5 (24 test questions)", icon: "sparkles" },
      { value: "0.685", label: "Category F1 (40 test messages)", icon: "activity" },
    ],
    pills: ["RAG", "MLOps", "Human-in-the-loop"],
    techStack: ["FastAPI", "PostgreSQL", "Qdrant", "scikit-learn", "Next.js", "Docker", "MLflow", "Prometheus"],
    githubUrl: "https://github.com/AOUIDAWajih/aiflow",
    liveUrl: null,
    mockupImage: "/project-aiflow.webp",
    bgGradient: "from-[#062a24] via-[#0b3d34] to-[#04181a]",
    watermarkText: "AIFLOW",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.30),transparent_70%)]",
    accentBadgeColor: "#10b981",
    hudChips: [
      { title: "Cited answers", subtitle: "Sources from your documents", status: "live" },
      { title: "Human approval", subtitle: "Before any reply is sent", status: "metric" },
    ],
    marqueeItems: ["AIFLOW", "RAG", "QDRANT", "MLFLOW", "FASTAPI", "CI / CD"],
  },
  {
    id: 10,
    categoryNumber: "03",
    tag: "RAG · Grounded AI · Full-Stack",
    categoryBadge: "LIVE DEMO",
    title: "DocMind AI",
    subtitle: "Answers From Your Documents, and Nothing Else",
    description:
      "Upload PDFs, Word files or notes, then ask questions. Every claim cites the page it comes from: click the marker to read the source passage with the supporting sentence highlighted. When the documents don't contain the answer, DocMind says so instead of guessing. A Private mode runs the whole pipeline in the browser, documents included.",
    metrics: [
      { value: "100%", label: "Recall@3 (18 test questions)", icon: "sparkles" },
      { value: "8 / 8", label: "Trap questions refused", icon: "shield" },
    ],
    pills: ["RAG", "Cited answers", "Privacy-first"],
    techStack: ["FastAPI", "LangChain", "pgvector", "ONNX Runtime", "Supabase", "Next.js", "WebGPU", "Docker"],
    githubUrl: "https://github.com/AOUIDAWajih/docmind",
    liveUrl: "https://docmind-app-lovat.vercel.app",
    mockupImage: "/project-docmind.webp",
    bgGradient: "from-[#141a26] via-[#1c2433] to-[#0b1019]",
    watermarkText: "DOCMIND",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(255,228,92,0.22),transparent_70%)]",
    accentBadgeColor: "#ffe45c",
    hudChips: [
      { title: "Cited answers", subtitle: "Page and passage for each claim", status: "live" },
      { title: "Refuses to guess", subtitle: "No evidence, no answer", status: "success" },
    ],
    marqueeItems: ["DOCMIND", "RAG", "PGVECTOR", "LANGCHAIN", "SUPABASE", "WEBGPU"],
  },
  {
    id: 9,
    categoryNumber: "04",
    tag: "Computer Vision · Edge AI",
    categoryBadge: "BROWSER AI",
    title: "Vision AI Analyzer",
    subtitle: "Computer Vision That Runs in the Browser",
    description:
      "Object detection (YOLOv8n), segmentation and classification run on the visitor's own device with ONNX Runtime Web, WebGPU first with a WASM fallback. No backend: images never leave the page. Models are exported from PyTorch to ONNX, and browser tests check that the site reproduces the Python results.",
    metrics: [
      { value: "4", label: "Models running in the browser", icon: "sparkles" },
      { value: "20.8 ms", label: "MobileNetV3-S median (WASM, CPU)", icon: "zap" },
    ],
    pills: ["Computer Vision", "ONNX", "Privacy-first"],
    techStack: ["PyTorch", "ONNX Runtime Web", "WebGPU", "YOLOv8", "Next.js", "TypeScript", "Playwright", "Docker"],
    githubUrl: "https://github.com/AOUIDAWajih/vision-ai-analyzer",
    liveUrl: "https://aouidawajih-vision-ai.vercel.app",
    mockupImage: "/project-vision-ai.webp",
    bgGradient: "from-[#0a1f12] via-[#0f2e1b] to-[#06140c]",
    watermarkText: "VISION",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,132,0.28),transparent_70%)]",
    accentBadgeColor: "#3ddc84",
    hudChips: [
      { title: "WebGPU / WASM", subtitle: "Inference on your device", status: "live" },
      { title: "Browser = Python", subtitle: "Results checked in CI", status: "success" },
    ],
    marqueeItems: ["VISION AI", "YOLOV8", "ONNX", "WEBGPU", "PYTORCH", "PLAYWRIGHT"],
  },
  {
    id: 1,
    categoryNumber: "05",
    tag: "Full-Stack · SaaS",
    categoryBadge: "MY PRODUCT",
    title: "Kachet",
    subtitle: "Digital Stamp Loyalty Card for Local Shops",
    description:
      "A loyalty card sold to local businesses in France: customers collect stamps on a digital card, shop staff scan a QR code to add them, and the merchant follows activity from a dashboard. Built end to end, from the API to the marketing site.",
    metrics: [
      { value: "FastAPI", label: "Python Backend", icon: "zap" },
      { value: "Postgres", label: "Per-Merchant Data", icon: "activity" },
    ],
    pills: ["Full-Stack", "SaaS", "France"],
    techStack: ["FastAPI", "PostgreSQL", "Next.js", "Docker", "Python"],
    liveUrl: "https://kachet-web.vercel.app/vitrine/index.html",
    mockupImage: "/project-kachet.webp",
    bgGradient: "from-[#2a1608] via-[#3b200d] to-[#160b04]",
    watermarkText: "KACHET",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(251,146,60,0.30),transparent_70%)]",
    accentBadgeColor: "#fb923c",
    hudChips: [
      { title: "Stamp card", subtitle: "QR scan by staff", status: "live" },
      { title: "Merchant dashboard", subtitle: "Data isolated per merchant", status: "metric" },
    ],
    marqueeItems: ["KACHET", "LOYALTY", "FASTAPI", "POSTGRESQL", "NEXT.JS", "DOCKER"],
  },
  {
    id: 2,
    categoryNumber: "06",
    tag: "Web · 3D · Augmented Reality",
    categoryBadge: "MY PRODUCT",
    title: "MenuView",
    subtitle: "3D Restaurant Menu in Augmented Reality",
    description:
      "Diners scan a QR code and see each dish in 3D on their table, with ingredients, allergens, quantity and price. Sold once per restaurant, with no subscription: each restaurant gets a small static site that runs without any server.",
    metrics: [
      { value: "3D + AR", label: "Dishes On The Table", icon: "sparkles" },
      { value: "0", label: "Servers Needed", icon: "cpu" },
    ],
    pills: ["3D", "Augmented Reality", "Static Site"],
    techStack: ["JavaScript", "model-viewer", "glTF / GLB", "USDZ", "Vercel"],
    liveUrl: "https://plat3d.vercel.app/demo/",
    mockupImage: "/project-menuview.webp",
    bgGradient: "from-[#151238] via-[#241d52] to-[#0d0c24]",
    watermarkText: "MENUVIEW",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.32),transparent_70%)]",
    accentBadgeColor: "#a855f7",
    hudChips: [
      { title: "QR code to 3D dish", subtitle: "Allergens and prices", status: "live" },
      { title: "One-time sale", subtitle: "No subscription", status: "metric" },
    ],
    marqueeItems: ["MENUVIEW", "3D MENU", "AUGMENTED REALITY", "QR CODE", "GLB", "USDZ"],
  },
  {
    id: 3,
    categoryNumber: "07",
    tag: "Company · Digital Solutions",
    categoryBadge: "MY COMPANY",
    title: "Nexora",
    subtitle: "Digital Solutions for Local Businesses",
    description:
      "The home site of my digital solutions brand: visitors pick a service, Kachet for loyalty or MenuView for 3D menus, and are sent to the right product. Static site in French and English.",
    metrics: [
      { value: "2", label: "Products", icon: "sparkles" },
      { value: "FR / EN", label: "Languages", icon: "activity" },
    ],
    pills: ["Brand", "Bilingual", "Static Site"],
    techStack: ["HTML", "CSS", "JavaScript", "Vercel"],
    liveUrl: "https://mon-commerce-sigma.vercel.app/",
    mockupImage: "/project-nexora.webp",
    bgGradient: "from-[#293548] via-[#1e293b] to-[#0f172a]",
    watermarkText: "NEXORA",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(148,163,184,0.30),transparent_70%)]",
    accentBadgeColor: "#38bdf8",
    hudChips: [
      { title: "Kachet · MenuView", subtitle: "Two products", status: "live" },
      { title: "French and English", subtitle: "Bilingual", status: "metric" },
    ],
    marqueeItems: ["NEXORA", "DIGITAL SOLUTIONS", "KACHET", "MENUVIEW", "FR / EN"],
  },
  {
    id: 4,
    categoryNumber: "08",
    tag: "NLP · LLM · Summarization",
    categoryBadge: "KAGGLE · 1ST PLACE",
    title: "Kaggle Medical Summarization",
    mockupImage: "/project-kaggle.webp",
    subtitle: "1st Place — Scientific Article Summarization",
    description:
      "An LLM-based system that summarizes medical publications, randomized controlled trials and observational studies, from long and complex texts. Careful text preprocessing, supervised training, and evaluation with ROUGE-1, ROUGE-2 and ROUGE-L.",
    metrics: [
      { value: "1st", label: "Kaggle Ranking", icon: "trending" },
      { value: "ROUGE", label: "Evaluation Metric", icon: "activity" },
    ],
    pills: ["NLP · LLM", "Summarization", "Kaggle Competition"],
    techStack: ["Python", "LLM", "Transformers", "ROUGE", "Jupyter"],
    githubUrl: "https://github.com/AOUIDAWajih/kaggle-medical-summarization",
    liveUrl: null,
    bgGradient: "from-[#151238] via-[#241d52] to-[#0d0c24]",
    watermarkText: "SUMMARIZATION",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.32),transparent_70%)]",
    accentBadgeColor: "#a855f7",
    hudChips: [
      { title: "Kaggle: 1st Place", subtitle: "Medical article summarization", status: "success" },
      { title: "ROUGE-1 / 2 / L", subtitle: "Automatic evaluation", status: "metric" },
    ],
    marqueeItems: ["KAGGLE", "1ST PLACE", "LLM", "SUMMARIZATION", "ROUGE", "MEDICAL NLP"],
  },
  {
    id: 5,
    categoryNumber: "09",
    tag: "RAG · Multi-Agent Systems",
    categoryBadge: "AGENTIC AI",
    title: "Agentic AI RAG",
    mockupImage: "/project-rag.webp",
    subtitle: "Multi-Agent Business Analyst",
    description:
      "A Streamlit application orchestrating five autonomous agents, ETL, analysis, RAG, forecasting and recommendation, to answer business questions from uploaded sales data, including open-ended \"why\" and strategy questions.",
    metrics: [
      { value: "5", label: "Cooperating Agents", icon: "cpu" },
      { value: "RAG", label: "Contextual Retrieval", icon: "sparkles" },
    ],
    pills: ["RAG", "Multi-Agent", "Forecasting"],
    techStack: ["Streamlit", "ChromaDB", "Gemini", "ARIMA", "Python"],
    githubUrl: "https://github.com/AOUIDAWajih/agentic-ai-rag",
    liveUrl: null,
    bgGradient: "from-[#293548] via-[#1e293b] to-[#0f172a]",
    watermarkText: "AGENTIC RAG",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(148,163,184,0.30),transparent_70%)]",
    accentBadgeColor: "#38bdf8",
    hudChips: [
      { title: "ETL · Analysis · RAG", subtitle: "Five agents", status: "live" },
      { title: "Forecast Agent", subtitle: "ARIMA or linear regression", status: "metric" },
    ],
    marqueeItems: ["AGENTIC AI", "RAG", "CHROMADB", "GEMINI", "STREAMLIT", "FORECASTING"],
  },
  {
    id: 6,
    categoryNumber: "10",
    tag: "Computer Vision · Deep Learning",
    categoryBadge: "DEEP LEARNING",
    title: "Emotion Detection CNN",
    mockupImage: "/project-cnn.webp",
    subtitle: "Facial Emotion Recognition, Built From Scratch",
    description:
      "A convolutional neural network designed and trained from scratch, with no pre-trained model, to recognize 7 emotions on FER-2013 faces. Haar Cascade face detection with OpenCV and a Streamlit demo app.",
    metrics: [
      { value: "≈63%", label: "Validation Accuracy", icon: "activity" },
      { value: "7", label: "Emotion Classes", icon: "sparkles" },
    ],
    pills: ["Computer Vision", "CNN", "Streamlit Demo"],
    techStack: ["TensorFlow", "Keras", "OpenCV", "Streamlit", "Python"],
    githubUrl: "https://github.com/AOUIDAWajih/emotion-detection-cnn",
    liveUrl: null,
    bgGradient: "from-[#0d2315] via-[#163820] to-[#08180e]",
    watermarkText: "VISION",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(74,222,128,0.28),transparent_70%)]",
    accentBadgeColor: "#22c55e",
    hudChips: [
      { title: "FER-2013", subtitle: "48×48 grayscale faces", status: "live" },
      { title: "7 Emotions", subtitle: "Softmax classifier", status: "metric" },
    ],
    marqueeItems: ["CNN", "FER-2013", "OPENCV", "KERAS", "FROM SCRATCH", "STREAMLIT"],
  },
  {
    id: 7,
    categoryNumber: "11",
    tag: "LLM · Fine-Tuning",
    categoryBadge: "GENERATIVE AI",
    title: "Mistral-7B QLoRA",
    mockupImage: "/project-mistral.webp",
    subtitle: "Parameter-Efficient LLM Fine-Tuning",
    description:
      "Fine-tuning of Mistral-7B-Instruct with 4-bit quantization (QLoRA) and PEFT on a Python code instruction dataset, using TRL's SFTTrainer and bitsandbytes. Designed to run on a single GPU (Colab, Kaggle).",
    metrics: [
      { value: "7B", label: "Model Parameters", icon: "cpu" },
      { value: "4-bit", label: "QLoRA Quantization", icon: "zap" },
    ],
    pills: ["LLM", "PEFT · QLoRA", "Single GPU"],
    techStack: ["PyTorch", "PEFT", "TRL", "bitsandbytes", "Hugging Face"],
    githubUrl: "https://github.com/AOUIDAWajih/mistral-qlora-finetuning",
    liveUrl: null,
    bgGradient: "from-[#112015] via-[#182a1d] to-[#0a140d]",
    watermarkText: "FINE-TUNING",
    innerGlow: "bg-[radial-gradient(ellipse_at_top_right,rgba(135,151,122,0.32),transparent_70%)]",
    accentBadgeColor: "#4ade80",
    hudChips: [
      { title: "Mistral-7B-Instruct", subtitle: "Base model", status: "live" },
      { title: "QLoRA + PEFT", subtitle: "4-bit adapters", status: "metric" },
    ],
    marqueeItems: ["MISTRAL", "QLORA", "PEFT", "TRL", "BITSANDBYTES", "FINE-TUNING"],
  },
];

/**
 * Sticky wrapper for one stacked card. It pins at 75px + index * 22px when the
 * card fits in the window; when it does not, it pins lower (even above the
 * top) so the card only sticks once its bottom, with the links, is in view.
 */
function StickyCard({ index, children }: { index: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const base = 75 + index * 22;
  const [top, setTop] = useState(base);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setTop(Math.min(base, window.innerHeight - el.offsetHeight - 16));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [base]);

  return (
    <div
      ref={ref}
      className="sticky w-full mb-14 sm:mb-20 lg:mb-28 last:mb-[90vh]"
      style={{ top: `${top}px`, zIndex: 10 + index }}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const { t, lang } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Pause continuous Sharingan CSS rotation when section is off-screen to preserve CPU
  usePauseOffscreenAnimation(sectionRef);
  const [activeTab, setActiveTab] = useState<Record<number, "overview" | "tech">>({});

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const headerEl = headerRef.current;
      if (!headerEl) return;

      // Scroll-Triggered Entrance Animation for Header & Heading (Reliable early trigger & clearProps)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headerEl,
          start: "top 92%",
          toggleActions: "restart none restart none",
        },
      });

      tl.fromTo(
        ".projects-loader",
        { scale: 0.6, opacity: 0, rotate: -45 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.65,
          ease: "back.out(1.7)",
          clearProps: "all",
        }
      )
        .fromTo(
          ".projects-word-reveal",
          {
            clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
            skewX: -12,
            letterSpacing: "0.14em",
            opacity: 0,
          },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            skewX: 0,
            letterSpacing: "-0.02em",
            opacity: 1,
            duration: 0.95,
            ease: "expo.out",
            clearProps: "all",
          },
          "-=0.25"
        )
        // Spin Sharingan 2 full rotations upon arrival/trigger (No continuous loop!)
        .fromTo(
          ".projects-loader .sharingon",
          { rotate: 0 },
          {
            rotate: 720,
            duration: 1.6,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .fromTo(
          ".projects-subtitle",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "all",
          },
          "-=0.3"
        );

      // Trigger Sharingan spin whenever user scrolls to or re-enters the Projects component
      if (typeof window !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          onEnter: () => {
            gsap.to(".projects-loader .sharingon", {
              rotate: "+=720",
              duration: 1.5,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
          onEnterBack: () => {
            gsap.to(".projects-loader .sharingon", {
              rotate: "+=720",
              duration: 1.5,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
        });
      }

      // Interactive 3D Mouse Parallax Tilt on Heading (shared quickTo utility)
      const headingEl = headerEl.querySelector<HTMLElement>(".projects-display-heading");
      return attachHeadingTilt(headingEl, 14);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full pt-16 sm:pt-24 pb-28 sm:pb-36 bg-[#F5F5F0] overflow-visible scroll-mt-24"
    >
      {/* Subtle Botanical Ambient Aura Background */}
      <div
        className="absolute top-10 left-1/4 w-96 h-96 bg-[#87977A]/[0.06] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 right-1/4 w-[30rem] h-[30rem] bg-[#DCE8D3]/[0.12] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================
          SECTION HEADER: Nuance-Style Botanical Clean Title (Animated)
          ======================================================== */}
      <div
        ref={headerRef}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 md:mb-20 text-center flex flex-col items-center [perspective:1000px]"
      >


        {/* Display Title + Naruto Sharingan Loader Container (Click/Hover Interactive Trigger) */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-7 mb-4">
          <div
            className="projects-loader shrink-0 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
            onClick={() => {
              gsap.to(".projects-loader .sharingon", {
                rotate: "+=360",
                duration: 0.9,
                ease: "power2.out",
                overwrite: "auto",
              });
            }}
            onMouseEnter={() => {
              gsap.to(".projects-loader .sharingon", {
                rotate: "+=360",
                duration: 0.9,
                ease: "power2.out",
                overwrite: "auto",
              });
            }}
            title="Click or hover to trigger Sharingan spin"
          >
            <SharinganLoader className="scale-90 sm:scale-100 md:scale-110" />
          </div>
          <h2 className="projects-display-heading font-dm-serif text-6xl sm:text-8xl md:text-9xl lg:text-[108px] text-[#26352A] tracking-[-0.02em] leading-none select-none cursor-default">
            <span className="inline-block overflow-hidden py-2 px-3">
              <span className="projects-word-reveal inline-block will-change-transform italic font-normal text-[#5A6E52] drop-shadow-[0_2px_15px_rgba(90,110,82,0.25)]">
                {t("Projects", "Projets")}
              </span>
            </span>
          </h2>
        </div>

        {/* Purani Tagline (Original Production AI Architecture Subtitle) */}
        <p className="projects-subtitle text-[#737D70] max-w-xl text-center text-xs sm:text-sm font-mono tracking-wider uppercase leading-relaxed">
          {t("Machine learning, LLM and RAG · From notebook to production", "Machine learning, LLM et RAG · Du notebook à la production")}
        </p>
      </div>

      {/* ========================================================
          STICKY STACKING CARDS DECK (Nuance Portfolio V2 Style)
          0-lag native CSS stacking with tiered offsets
          ======================================================== */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        {PROJECT_SHOWCASES.map((baseProject, index) => {
          const fr = lang === "fr" ? projectsFr[baseProject.id] : undefined;
          const project: ProjectShowcase = fr
            ? {
                ...baseProject,
                tag: fr.tag,
                subtitle: fr.subtitle,
                description: fr.description,
                pills: fr.pills ?? baseProject.pills,
                categoryBadge: fr.categoryBadge ?? baseProject.categoryBadge,
                metrics: baseProject.metrics.map((m, i) => ({ ...m, label: fr.metricLabels?.[i] ?? m.label })),
              }
            : baseProject;
          const currentTab = activeTab[project.id] || "overview";

          return (
            <StickyCard key={project.id} index={index}>
              {/* Outer Card Shell with Framer Nuance Styling */}
              <div className="relative w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-white border border-[#26352A]/10 shadow-[0_25px_60px_-15px_rgba(38,53,42,0.12),0_2px_8px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-10 xl:p-12 overflow-hidden transition-all duration-300 hover:shadow-[0_30px_70px_-15px_rgba(38,53,42,0.18)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  
                  {/* ==================== LEFT COLUMN: Project Details ==================== */}
                  <div className="lg:col-span-5 flex flex-col justify-between order-2 lg:order-1">
                    {/* Top: Metadata, Title, Description */}
                    <div>
                      {/* Category Label with Pill Badge */}
                      <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                        <span className="font-mono text-xs uppercase text-[#87977A] font-bold tracking-wider">
                          {`${project.categoryNumber} // ${project.tag}`}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold bg-[#EEEFE5] text-[#26352A]/80 border border-[#87977A]/25 uppercase">
                          {project.categoryBadge}
                        </span>
                      </div>

                      {/* Editorial Project Title (Nuance Serif Presentation) */}
                      <h3 className="font-editorial text-3xl sm:text-4xl lg:text-[40px] leading-[1.10] text-[#26352A] font-normal tracking-[-0.015em] mb-4">
                        <span>{project.title}</span>
                        <span className="text-[#87977A] block font-sans text-base sm:text-lg font-medium tracking-normal mt-1 text-[#737D70]">
                          — {project.subtitle}
                        </span>
                      </h3>

                      {/* Mini Switcher Tabs: Overview vs Tech Architecture */}
                      <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F5F5F0] border border-[#26352A]/[0.08] w-fit mb-5">
                        <button
                          type="button"
                          onClick={() => setActiveTab((prev) => ({ ...prev, [project.id]: "overview" }))}
                          className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                            currentTab === "overview"
                              ? "bg-white text-[#26352A] shadow-xs font-semibold"
                              : "text-[#737D70] hover:text-[#26352A]"
                          }`}
                        >
                          {t("Overview", "Aperçu")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab((prev) => ({ ...prev, [project.id]: "tech" }))}
                          className={`px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                            currentTab === "tech"
                              ? "bg-white text-[#26352A] shadow-xs font-semibold"
                              : "text-[#737D70] hover:text-[#26352A]"
                          }`}
                        >
                          {t("Architecture & Stack", "Architecture et stack")}
                        </button>
                      </div>

                      {/* Tab 1: Overview */}
                      {currentTab === "overview" && (
                        <div className="space-y-5 animate-in fade-in duration-200">
                          <p className="text-[#5A6856] text-sm sm:text-[15px] leading-relaxed">
                            {project.description}
                          </p>

                          {/* Highlight Metric Badges */}
                          <div className="grid grid-cols-2 gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#F5F5F0]/85 border border-[#26352A]/[0.08] shadow-2xs">
                            {project.metrics.map((metric, mIdx) => (
                              <div key={mIdx} className="flex items-start gap-2.5">
                                <div className="w-8 h-8 rounded-xl bg-[#EEEFE5] flex items-center justify-center text-[#26352A] shrink-0 border border-[#87977A]/20">
                                  {metric.icon === "shield" && <ShieldCheck size={16} className="text-[#87977A]" />}
                                  {metric.icon === "zap" && <Zap size={16} className="text-[#87977A]" />}
                                  {metric.icon === "trending" && <TrendingUp size={16} className="text-[#87977A]" />}
                                  {metric.icon === "activity" && <Activity size={16} className="text-[#87977A]" />}
                                  {metric.icon === "sparkles" && <Sparkles size={16} className="text-[#87977A]" />}
                                  {metric.icon === "cpu" && <Cpu size={16} className="text-[#87977A]" />}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-lg sm:text-xl font-bold text-[#26352A] tracking-tight leading-tight">
                                    {metric.value}
                                  </span>
                                  <span className="text-[10px] sm:text-[11px] font-mono text-[#737D70] uppercase mt-0.5">
                                    {metric.label}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tab 2: Tech Architecture */}
                      {currentTab === "tech" && (
                        <div className="space-y-4 animate-in fade-in duration-200">
                          <p className="text-xs font-mono uppercase tracking-wider text-[#737D70] font-semibold">
                            {t("Core Engineering Stack:", "Stack technique :")}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EEEFE5] border border-[#87977A]/30 text-xs font-semibold text-[#26352A]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#87977A]" />
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="p-3 rounded-xl bg-[#EEEFE5]/60 border border-[#87977A]/20 text-xs text-[#5A6856] leading-relaxed">
                            Engineered for high throughput, production fault-tolerance, and scalable cloud deployment.
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom: Pill Chips & CTAs */}
                    <div className="pt-6 border-t border-[#26352A]/[0.08] flex flex-wrap items-center justify-between gap-4 mt-6">
                      {/* Tag Chips */}
                      <div className="flex flex-wrap items-center gap-2">
                        {project.pills.map((pill, pIdx) => (
                          <span
                            key={pIdx}
                            className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#EEEFE5] text-[#26352A] text-[11px] sm:text-xs font-mono font-medium border border-[#87977A]/25"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#26352A] hover:bg-[#1E2820] text-white text-xs font-semibold transition-all shadow-sm hover:scale-[1.03] cursor-pointer"
                            title="Visit Live Application"
                          >
                            <ExternalLink size={13} className="text-[#DCE8D3] transition-transform duration-200 group-hover:scale-110" />
                            <span>{t("Live Demo", "Voir le site")}</span>
                            <ArrowUpRight size={13} className="text-white/60 group-hover:text-white transition-colors" />
                          </a>
                        )}

                        {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#EEEFE5] hover:bg-[#E2E4D6] text-[#26352A] text-xs font-semibold transition-all shadow-sm hover:scale-[1.03] cursor-pointer border border-[#87977A]/30"
                          title="View Source on GitHub"
                        >
                          <GithubIcon size={14} className="text-[#26352A] transition-transform duration-200 group-hover:scale-110" />
                          <span>{t("View Code", "Voir le code")}</span>
                          <ArrowUpRight size={13} className="text-[#26352A]/60 group-hover:text-[#26352A] transition-colors" />
                        </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ==================== RIGHT COLUMN: Visual Showcase ==================== */}
                  <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
                    <div className="relative w-full h-[320px] sm:h-[420px] lg:h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-[24px] sm:rounded-[30px] overflow-hidden border border-[#26352A]/15 shadow-xl bg-[#121613] group">
                      {project.mockupImage ? (
                        <Image
                          src={project.mockupImage}
                          alt={`${project.title} Interface Showcase`}
                          fill
                          priority={index === 0}
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          className="object-cover object-center select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 750px"
                        />
                      ) : (
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} flex items-center justify-center overflow-hidden`}
                          role="img"
                          aria-label={`${project.title} cover`}
                        >
                          <div className={`absolute inset-0 ${project.innerGlow}`} />
                          <span className="relative px-6 text-center font-headline text-4xl sm:text-6xl lg:text-6xl xl:text-7xl uppercase leading-[0.9] tracking-tight text-white/10 select-none">
                            {project.watermarkText}
                          </span>
                          <span
                            className="absolute bottom-5 left-5 rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white/90"
                            style={{ backgroundColor: `${project.accentBadgeColor}33`, border: `1px solid ${project.accentBadgeColor}66` }}
                          >
                            {project.tag}
                          </span>
                        </div>
                      )}

                      {/* Anti-Theft Protection Mask */}
                      <div
                        className="absolute inset-0 z-30 pointer-events-auto select-none"
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                      />

                      {/* Subtle Vignette Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />
                    </div>
                  </div>

                </div>
              </div>
            </StickyCard>
          );
        })}
        {/* Spacer buffer to allow the final cards to dock seamlessly without premature unsticking */}
        <div className="h-[750px] w-full pointer-events-none" aria-hidden="true" />
      </div>
    </section>
  );
}
