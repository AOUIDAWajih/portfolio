// Central Site Configuration & SEO Metadata Source of Truth
// All canonical metadata, URLs, social links, and structured data reference this file.

// À remplacer par l'adresse définitive une fois le site déployé.
export const SITE_URL = "https://aouidawajih-portfolio.vercel.app" as const;

export const NAME = "Wajih Aouida" as const;
export const NICKNAME = "Wajih" as const;
export const ROLE = "Data Scientist and AI Engineer" as const;

// Under 160 characters, plain, specific, zero buzzwords
export const DESCRIPTION =
  "Data scientist and AI engineer specializing in machine learning, NLP, LLMs and RAG systems. Master MIASHS, based in Paris, France." as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/AOUIDAWajih",
  linkedin: "https://www.linkedin.com/in/wajihaouida-data/",
} as const;

export interface SiteProject {
  title: string;
  description: string;
  github?: string;
  live?: string;
  tag: string;
}

export const SITE_PROJECTS: readonly SiteProject[] = [
  {
    title: "Industrial Vision AI",
    description:
      "AI visual inspection of metal parts: anomaly detection trained on defect-free parts only, located and measured defects, quality decision and PDF report (PyTorch, ONNX Runtime, OpenCV, FastAPI, PostgreSQL, React).",
    github: "https://github.com/AOUIDAWajih/industrial-vision-ai",
    live: "https://industrial-vision-ai.vercel.app",
    tag: "Computer Vision",
  },
  {
    title: "AIFlow",
    description:
      "Production AI platform for customer support: answers with cited sources, ticket classification, human-approved replies (FastAPI, Qdrant, scikit-learn, Next.js, MLflow).",
    github: "https://github.com/AOUIDAWajih/aiflow",
    tag: "RAG · MLOps",
  },
  {
    title: "DocMind AI",
    description:
      "Grounded document Q&A: answers cite their page and passage, and the app refuses when the documents don't hold the answer; Private mode runs fully in the browser (FastAPI, LangChain, pgvector, Supabase, Next.js, WebGPU).",
    github: "https://github.com/AOUIDAWajih/docmind",
    live: "https://docmind-app-lovat.vercel.app",
    tag: "RAG · Grounded AI",
  },
  {
    title: "Vision AI Analyzer",
    description:
      "Computer vision in the browser: object detection (YOLOv8n), segmentation and classification with ONNX Runtime Web, WebGPU or WASM, no backend (PyTorch, ONNX, Next.js).",
    github: "https://github.com/AOUIDAWajih/vision-ai-analyzer",
    live: "https://aouidawajih-vision-ai.vercel.app",
    tag: "Computer Vision",
  },
  {
    title: "Kachet",
    description:
      "Digital stamp loyalty card sold to local businesses in France: QR scan by staff and merchant dashboard (FastAPI, PostgreSQL, Next.js).",
    live: "https://kachet-web.vercel.app/vitrine/index.html",
    tag: "Full-Stack · SaaS",
  },
  {
    title: "MenuView",
    description:
      "3D restaurant menu in augmented reality, sold once per restaurant as a static site without subscription.",
    live: "https://plat3d.vercel.app/demo/",
    tag: "3D · AR",
  },
  {
    title: "Nexora",
    description:
      "Home site of a digital solutions brand offering Kachet and MenuView, in French and English.",
    live: "https://mon-commerce-sigma.vercel.app/",
    tag: "Brand",
  },
  {
    title: "Kaggle Medical Summarization",
    description:
      "LLM-based automatic summarization of medical scientific articles, evaluated with ROUGE. 1st place in the Kaggle competition.",
    github: "https://github.com/AOUIDAWajih/kaggle-medical-summarization",
    tag: "NLP · LLM",
  },
  {
    title: "Agentic AI RAG",
    description:
      "Multi-agent Streamlit app (ETL, analysis, RAG, forecasting, recommendation) answering business questions, including \"why\" questions, from sales data.",
    github: "https://github.com/AOUIDAWajih/agentic-ai-rag",
    tag: "RAG · Agents",
  },
  {
    title: "Emotion Detection CNN",
    description:
      "Convolutional neural network built from scratch to recognize 7 facial emotions on FER-2013, with a Streamlit demo.",
    github: "https://github.com/AOUIDAWajih/emotion-detection-cnn",
    tag: "Computer Vision",
  },
  {
    title: "Mistral-7B QLoRA Fine-tuning",
    description:
      "Parameter-efficient fine-tuning of Mistral-7B-Instruct with 4-bit QLoRA and PEFT on a Python code instruction dataset.",
    github: "https://github.com/AOUIDAWajih/mistral-qlora-finetuning",
    tag: "LLM · Fine-tuning",
  },
] as const;

// Core technologies explicitly showcased across projects on the site (used for knowsAbout in JSON-LD)
export const SITE_TECHNOLOGIES: readonly string[] = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Large Language Models",
  "Retrieval-Augmented Generation",
  "Time Series Forecasting",
  "Computer Vision",
  "Python",
  "PyTorch",
  "TensorFlow",
  "scikit-learn",
  "LangChain",
  "Hugging Face",
  "FastAPI",
  "PostgreSQL",
  "Docker",
] as const;
