import {
  PersonalInfo,
  Skill,
  SkillCategory,
  Project,
  ExperienceItem,
  Certification,
  NavLink,
} from "@/types/portfolio";
import { NAME, NICKNAME, ROLE, SOCIAL_LINKS } from "@/lib/site";

// Portfolio Data — sourced from Wajih Aouida's resume and GitHub repositories

export const personal: PersonalInfo = {
  name: NAME,
  nickname: NICKNAME,
  role: ROLE,
  badge: "DATA SCIENTIST · AI ENGINEER · ML · NLP · RAG",
  heroLine1: "Know your data.",
  heroLine2: "Ship the model.",
  subtitle:
    "Master's graduate in applied mathematics and computer science (MIASHS). I build machine learning models, LLM and RAG applications, and the data pipelines that put them into production, with Python, SQL, PyTorch and FastAPI.",
  ctaExplore: {
    label: "Explore My Work",
    targetId: "about",
  },
  email: "wajihbenaouida@gmail.com",
  github: SOCIAL_LINKS.github,
  linkedin: SOCIAL_LINKS.linkedin,
  githubUsername: "AOUIDAWajih",
  location: "Paris, France",
};

export const skills: Skill[] = [
  // 1. AI / ML & GenAI
  { name: "Python", category: "AI / ML", icon: "python", level: "Expert", desc: "Core language for ML, NLP and data pipelines" },
  { name: "PyTorch", category: "AI / ML", icon: "pytorch", level: "Advanced", desc: "Neural networks, fine-tuning and Transformers" },
  { name: "TensorFlow", category: "AI / ML", icon: "tensorflow", level: "Advanced", desc: "CNNs and deep learning with Keras" },
  { name: "scikit-learn", category: "AI / ML", icon: "scikit-learn", level: "Advanced", desc: "Supervised and unsupervised learning, clustering" },
  { name: "LangChain", category: "AI / ML", icon: "langchain", level: "Advanced", desc: "RAG pipelines and LLM orchestration" },
  { name: "Hugging Face", category: "AI / ML", icon: "huggingface", level: "Advanced", desc: "Transformers, BERT and PEFT/QLoRA fine-tuning" },
  { name: "spaCy", category: "AI / ML", icon: "spacy", level: "Advanced", desc: "NLP: FastText, Word2Vec and embeddings" },
  { name: "Pandas", category: "AI / ML", icon: "pandas", level: "Expert", desc: "Data manipulation and feature engineering" },
  { name: "NumPy", category: "AI / ML", icon: "numpy", level: "Expert", desc: "Numerical computing and SciPy signal processing" },

  // 2. Web & Backend
  { name: "FastAPI", category: "Web & Backend", icon: "fastapi", level: "Advanced", desc: "High-performance REST APIs and model inference" },
  { name: "Flask", category: "Web & Backend", icon: "flask", level: "Advanced", desc: "Lightweight APIs and data apps" },
  { name: "PostgreSQL", category: "Web & Backend", icon: "postgresql", level: "Advanced", desc: "Relational modeling and ETL on large volumes" },
  { name: "SQL", category: "Web & Backend", icon: "sql", level: "Advanced", desc: "PostgreSQL and Oracle PL/SQL" },

  // 3. Cloud & DevOps
  { name: "Docker", category: "Cloud & DevOps", icon: "docker", level: "Advanced", desc: "Reproducible environments and deployment" },
  { name: "GitLab CI/CD", category: "Cloud & DevOps", icon: "gitlab", level: "Intermediate", desc: "Automated tests and model delivery" },
  { name: "Google Cloud", category: "Cloud & DevOps", icon: "gcp", level: "Intermediate", desc: "BigQuery and cloud data workflows" },
  { name: "Hadoop", category: "Cloud & DevOps", icon: "hadoop", level: "Intermediate", desc: "Big data and ETL" },

  // 4. Core & Systems
  { name: "R", category: "Core & Systems", icon: "r", level: "Advanced", desc: "Statistics and data analysis" },
  { name: "Git", category: "Core & Systems", icon: "git", level: "Expert", desc: "Version control and collaborative workflows" },
];

export const skillCategories: SkillCategory[] = ["AI / ML", "Web & Backend", "Cloud & DevOps", "Core & Systems"];

export const projects: Project[] = [
  {
    id: 11,
    title: "Industrial Vision AI",
    subtitle: "AI Visual Inspection",
    description:
      "Visual quality inspection of metal parts: anomalies are outlined, measured and turned into a conforming, non-conforming or review decision with a PDF report. Trained on defect-free parts only. PyTorch, ONNX Runtime, OpenCV, FastAPI, PostgreSQL, React.",
    tech: ["PyTorch", "ONNX", "FastAPI", "React"],
    github: "https://github.com/AOUIDAWajih/industrial-vision-ai",
    live: "https://industrial-vision-ai.vercel.app",
    featured: true,
    size: "large",
    tag: "Computer Vision",
    color: "#ffbf00",
  },
  {
    id: 8,
    title: "AIFlow",
    subtitle: "Production AI Platform",
    description:
      "Customer support AI: cited answers from your documents, ticket classification, human-approved replies. FastAPI, PostgreSQL, Qdrant, scikit-learn, Next.js, MLflow.",
    tech: ["FastAPI", "Qdrant", "scikit-learn", "Next.js"],
    github: "https://github.com/AOUIDAWajih/aiflow",
    live: null,
    featured: true,
    size: "large",
    tag: "RAG · MLOps",
    color: "#10b981",
  },
  {
    id: 10,
    title: "DocMind AI",
    subtitle: "Grounded Document Q&A",
    description:
      "Ask questions about your documents: every answer cites its page and passage, and the app refuses when the documents don't hold the answer. Private mode runs fully in the browser. FastAPI, LangChain, pgvector, Supabase, Next.js, WebGPU.",
    tech: ["FastAPI", "pgvector", "Supabase", "Next.js"],
    github: "https://github.com/AOUIDAWajih/docmind",
    live: "https://docmind-app-lovat.vercel.app",
    featured: true,
    size: "large",
    tag: "RAG · Grounded AI",
    color: "#ffe45c",
  },
  {
    id: 9,
    title: "Vision AI Analyzer",
    subtitle: "Browser Computer Vision",
    description:
      "Object detection, segmentation and classification running in the browser with ONNX Runtime Web (WebGPU / WASM). No backend, images never uploaded. PyTorch, ONNX, YOLOv8, Next.js.",
    tech: ["PyTorch", "ONNX", "WebGPU", "Next.js"],
    github: "https://github.com/AOUIDAWajih/vision-ai-analyzer",
    live: "https://aouidawajih-vision-ai.vercel.app",
    featured: true,
    size: "large",
    tag: "Computer Vision",
    color: "#3ddc84",
  },
  {
    id: 1,
    title: "Kachet",
    subtitle: "Digital Stamp Loyalty Card",
    description:
      "Loyalty card sold to local businesses in France: stamps collected on a digital card, QR scan by staff, merchant dashboard. FastAPI, PostgreSQL, Next.js, Docker.",
    tech: ["FastAPI", "PostgreSQL", "Next.js", "Docker"],
    live: "https://kachet-web.vercel.app/vitrine/index.html",
    featured: true,
    size: "large",
    tag: "Full-Stack · SaaS",
    color: "#fb923c",
  },
  {
    id: 2,
    title: "MenuView",
    subtitle: "3D Restaurant Menu in AR",
    description:
      "Diners scan a QR code and see each dish in 3D on their table, with allergens and prices. Sold once per restaurant, as a static site without servers.",
    tech: ["JavaScript", "model-viewer", "glTF", "USDZ"],
    live: "https://plat3d.vercel.app/demo/",
    featured: true,
    size: "medium",
    tag: "3D · Augmented Reality",
    color: "#a855f7",
  },
  {
    id: 3,
    title: "Nexora",
    subtitle: "Digital Solutions Brand",
    description:
      "Home site of my digital solutions brand: visitors choose Kachet or MenuView. Static site in French and English.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://mon-commerce-sigma.vercel.app/",
    featured: true,
    size: "medium",
    tag: "Brand · Bilingual",
    color: "#38bdf8",
  },
  {
    id: 4,
    title: "Kaggle Medical Summarization",
    subtitle: "1st Place — Scientific Article Summarization",
    description:
      "LLM-based automatic summarization of medical publications (randomized controlled trials and observational studies), evaluated with ROUGE-1, ROUGE-2 and ROUGE-L. 1st place in the Kaggle competition.",
    tech: ["Python", "LLM", "Transformers", "ROUGE"],
    github: "https://github.com/AOUIDAWajih/kaggle-medical-summarization",
    live: null,
    featured: true,
    size: "large",
    tag: "NLP · LLM",
    color: "#d9ff5c",
  },
  {
    id: 5,
    title: "Agentic AI RAG",
    subtitle: "Multi-Agent Business Analyst",
    description:
      "Streamlit application orchestrating five agents (ETL, analysis, RAG, forecasting, recommendation) to answer business questions, including open-ended \"why\" questions, from uploaded sales data.",
    tech: ["Streamlit", "ChromaDB", "Gemini", "RAG", "ARIMA"],
    github: "https://github.com/AOUIDAWajih/agentic-ai-rag",
    live: null,
    featured: true,
    size: "medium",
    tag: "RAG · Agents",
    color: "#b8deff",
  },
  {
    id: 6,
    title: "Emotion Detection CNN",
    subtitle: "Facial Emotion Recognition",
    description:
      "Convolutional neural network designed and trained from scratch to recognize 7 facial emotions on FER-2013, with OpenCV face detection and a Streamlit demo. About 63% validation accuracy.",
    tech: ["TensorFlow", "Keras", "OpenCV", "Streamlit"],
    github: "https://github.com/AOUIDAWajih/emotion-detection-cnn",
    live: null,
    featured: true,
    size: "medium",
    tag: "Computer Vision",
    color: "#22c55e",
  },
  {
    id: 7,
    title: "Mistral-7B QLoRA",
    subtitle: "Parameter-Efficient Fine-Tuning",
    description:
      "Fine-tuning of Mistral-7B-Instruct with 4-bit quantization (QLoRA) and PEFT on a Python code instruction dataset, using TRL's SFTTrainer and bitsandbytes.",
    tech: ["PyTorch", "PEFT", "TRL", "bitsandbytes", "Hugging Face"],
    github: "https://github.com/AOUIDAWajih/mistral-qlora-finetuning",
    live: null,
    featured: true,
    size: "small",
    tag: "LLM · Fine-tuning",
    color: "#d9ff5c",
  },
];

export const experience: ExperienceItem[] = [
  {
    title: "CTO & Co-founder",
    company: "Safe Predictive Innovation — Lyon",
    period: "2025 — 2026",
    description:
      "Designed a predictive maintenance system to anticipate industrial equipment failures: sensor data ingestion, cleaning, feature engineering, time-series and classification models for anomaly detection, and an automated end-to-end Python pipeline. Defined the technical MVP and overall architecture (backend + data pipeline).",
    tech: ["Python", "Time Series", "LSTM", "Anomaly Detection", "ML Pipeline"],
    type: "work",
  },
  {
    title: "Data Scientist & Research Intern",
    company: "UFR ASSP — Lyon",
    period: "2025",
    description:
      "Built a feature extraction module based on Signature Theory on 5k+ time series (40% dimensionality reduction without information loss) and a Subspace Clustering algorithm improving cluster purity by 22% over K-means. Automated the full analysis pipeline, saving 12 hours of manual work per week.",
    tech: ["Python", "Signature Theory", "Subspace Clustering", "Time Series"],
    type: "work",
  },
  {
    title: "Data Scientist & AI Engineer Intern",
    company: "INS-Solutions — Paris",
    period: "2024",
    description:
      "Built a FastAPI/PostgreSQL backend handling 500+ transactions per minute (<100 ms latency) and ETL pipelines processing 1M+ rows per day. Trained an occupancy prediction model (92% accuracy on 24h forecasts) and NLP models (embeddings/LLM) generating 10k+ smart notifications per day with a 60% click rate.",
    tech: ["FastAPI", "PostgreSQL", "NLP", "Embeddings", "ETL"],
    type: "work",
  },
  {
    title: "1st Place — Kaggle Competition",
    company: "Scientific Article Summarization",
    period: "2025",
    description:
      "Ranked first in the Kaggle competition on automatic summarization of medical scientific articles, using an LLM evaluated with ROUGE metrics.",
    tech: ["LLM", "NLP", "ROUGE"],
    type: "achievement",
  },
  {
    title: "Master MIASHS",
    company: "Université Lumière Lyon 2",
    period: "2023 — 2025",
    description:
      "Mathematics and computer science applied to humanities and social sciences: machine learning, statistics, data analysis and modeling.",
    tech: ["Machine Learning", "Statistics", "Data Science"],
    type: "education",
  },
  {
    title: "Licence MIASHS",
    company: "Université de Caen Normandie",
    period: "2020 — 2023",
    description:
      "Foundations in mathematics, computer science and data analysis applied to the humanities and social sciences.",
    tech: ["Mathematics", "Computer Science", "Data Analysis"],
    type: "education",
  },
];


export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const certifications: Certification[] = [
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", year: "Jun 2025", icon: "ibm", color: "#1F70C1", credentialUrl: "https://www.credly.com/badges/bb75a64d-7477-4d20-9ad5-af747f0865e0" },
  { name: "Data Fundamentals", issuer: "IBM SkillsBuild", year: "Jul 2025", icon: "ibm", color: "#1F70C1", credentialUrl: "https://www.credly.com/badges/907e50da-dd10-4599-8312-469654e04731" },
  { name: "Power BI", issuer: "365 Data Science", year: "Nov 2025", icon: "365", color: "#0F8F6B", credentialUrl: "https://learn.365datascience.com/c/01387c500b/" },
  { name: "Product Management for AI & Data Science", issuer: "365 Data Science", year: "Nov 2025", icon: "365", color: "#0F8F6B", credentialUrl: "https://learn.365datascience.com/c/bd77916d44/" },
];
