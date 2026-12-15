"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, CornerDownLeft, Sparkles, Download, Mail } from "lucide-react";
import { personal } from "@/lib/data";
import { useLang, useLocalizedData } from "@/lib/i18n";

interface HistoryItem {
  id: string;
  command: string;
  output: React.ReactNode;
}

const COMMAND_HINTS = [
  "help",
  "whoami",
  "skills",
  "projects",
  "contact",
  "resume",
  "sudo hire",
  "clear",
];

function Welcome() {
  const { t } = useLang();
  return (
    <div className="space-y-1.5 text-xs text-[#ffffff90]">
      <p className="text-[#d9ff5c] font-bold">
        {t("🚀 Welcome to Wajih's Interactive Terminal v2.4", "🚀 Bienvenue dans le terminal interactif de Wajih v2.4")}
      </p>
      <p>
        {t("Type", "Tape")} <span className="text-[#d9ff5c] font-mono font-semibold">help</span> {t("to view available commands, or click any suggestion below.", "pour voir les commandes, ou clique sur une suggestion ci-dessous.")}
      </p>
    </div>
  );
}

export default function CommandPalette() {
  const { t } = useLang();
  const { projects } = useLocalizedData();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: "welcome",
      command: "welcome",
      output: <Welcome />,
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Global shortcut (Ctrl+K or Cmd+K) & custom event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-terminal", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-terminal", handleCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    let outputNode: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        outputNode = (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-[#d9ff5c] font-bold mb-1.5">{t("Available Commands:", "Commandes disponibles :")}</p>
            <div className="grid grid-cols-2 gap-1.5 text-[#ffffff80]">
              <div><span className="text-white font-semibold">whoami</span> — {t("About Wajih", "À propos de Wajih")}</div>
              <div><span className="text-white font-semibold">skills</span> — {t("AI/ML & Tech Stack", "IA/ML et technologies")}</div>
              <div><span className="text-white font-semibold">projects</span> — {t("Featured Products", "Projets phares")}</div>
              <div><span className="text-white font-semibold">contact</span> — {t("Get in touch", "Me contacter")}</div>
              <div><span className="text-white font-semibold">resume</span> — {t("Download my resume", "Télécharger mon CV")}</div>
              <div><span className="text-[#d9ff5c] font-semibold">sudo hire</span> — {t("Secret Command", "Commande secrète")}</div>
              <div><span className="text-white font-semibold">clear</span> — {t("Reset terminal", "Vider le terminal")}</div>
              <div><span className="text-white font-semibold">exit</span> — {t("Close terminal", "Fermer le terminal")}</div>
            </div>
          </div>
        );
        break;

      case "whoami":
        outputNode = (
          <div className="space-y-2 text-xs leading-relaxed text-[#ffffff90]">
            <p className="font-bold text-white text-sm">Wajih Aouida</p>
            <p>
              {t("Data Scientist & AI Engineer specializing in Machine Learning, NLP, LLMs and RAG systems, with data pipelines and APIs in production.", "Data scientist et ingénieur IA spécialisé en machine learning, NLP, LLM et systèmes RAG, avec des pipelines de données et des API en production.")}
            </p>
            <p className="text-[#ffffff70]">
              {t("📍 Paris, France · 🎓 Master MIASHS (Lyon 2, 2025) · 🥇 1st place Kaggle summarization", "📍 Paris, France · 🎓 Master MIASHS (Lyon 2, 2025) · 🥇 1re place Kaggle (résumé automatique)")}
            </p>
          </div>
        );
        break;

      case "skills":
        outputNode = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-[#d9ff5c] font-bold">{t("Tech Stack & Domains:", "Technologies et domaines :")}</p>
            <div className="space-y-1.5 text-[#ffffff85]">
              <p>
                <span className="text-[#c0adff] font-semibold">AI/ML:</span>{" "}
                Python, PyTorch, TensorFlow, scikit-learn, spaCy, LangChain, Hugging Face
              </p>
              <p>
                <span className="text-[#b8deff] font-semibold">Data:</span>{" "}
                Pandas, NumPy, SciPy, SQL, Hadoop, BigQuery, Power BI
              </p>
              <p>
                <span className="text-[#d9ff5c] font-semibold">Backend:</span>{" "}
                FastAPI, Flask, PostgreSQL, Oracle PL/SQL, REST APIs
              </p>
              <p>
                <span className="text-[#f1e05a] font-semibold">Tools:</span>{" "}
                Docker, Git, GitLab CI/CD, Jupyter, Streamlit
              </p>
            </div>
          </div>
        );
        break;

      case "projects":
        outputNode = (
          <div className="space-y-2 text-xs">
            <p className="text-[#d9ff5c] font-bold font-mono">{t("Featured Projects Shipped:", "Projets phares livrés :")}</p>
            <div className="space-y-1.5">
              {projects.map((p) => (
                <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 rounded-lg bg-white/5 border border-white/5">
                  <div>
                    <span className="font-semibold text-white">{p.title}</span>
                    <span className="text-[#ffffff60] text-[11px] ml-2">({p.tag})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#d9ff5c] hover:underline font-mono text-[11px]"
                      >
                        Live Demo →
                      </a>
                    )}
                    {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ffffff80] hover:text-white hover:underline font-mono text-[11px]"
                    >
                      View Code →
                    </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "contact":
        outputNode = (
          <div className="space-y-2 text-xs">
            <p className="text-[#d9ff5c] font-bold font-mono">{t("Direct Channels:", "Contact direct :")}</p>
            <p className="text-white flex items-center gap-2">
              <Mail size={13} className="text-[#d9ff5c]" />
              <a href={`mailto:${personal.email}`} className="underline hover:text-[#d9ff5c]">
                {personal.email}
              </a>
            </p>
            <p className="text-[#ffffff70]">
              LinkedIn:{" "}
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="underline text-white">
                {personal.linkedin}
              </a>
            </p>
          </div>
        );
        break;

      case "resume":
      case "cv": {
        outputNode = (
          <div className="space-y-2 text-xs">
            <p className="text-[#2da44e] font-bold font-mono">{t("📄 Resume ready to download", "📄 CV prêt à télécharger")}</p>
            <a
              href="/cv-wajih-aouida.pdf" download="CV-Wajih-Aouida.pdf"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-[#242426] font-semibold text-xs mt-1"
            >
              <Download size={13} />
              <span>{t("Download resume (PDF)", "Télécharger le CV (PDF)")}</span>
            </a>
          </div>
        );
        break;
      }

      case "sudo hire":
      case "hire":
        outputNode = (
          <div className="p-3 rounded-xl bg-gradient-to-r from-[#d9ff5c]/20 to-[#40c463]/20 border border-[#d9ff5c]/40 text-xs space-y-1.5">
            <p className="text-[#d9ff5c] font-bold text-sm flex items-center gap-2">
              <Sparkles size={16} /> {t("OFFER ACCEPTED! 🎉", "OFFRE ACCEPTÉE ! 🎉")}
            </p>
            <p className="text-white leading-relaxed">
              {t("Permission granted: Root level access unlocked. Let's build intelligent systems together!", "Permission accordée : accès root débloqué. Construisons ensemble des systèmes intelligents !")}
            </p>
            <p className="text-[#d9ff5c] font-mono text-[11px] pt-1">
              {t("Email copied to clipboard:", "E-mail copié dans le presse-papiers :")} {personal.email}
            </p>
          </div>
        );
        navigator.clipboard?.writeText(personal.email).catch(() => {});
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "exit":
        setIsOpen(false);
        setInput("");
        return;

      default:
        outputNode = (
          <p className="text-xs text-[#ff6b6b] font-mono">
            {t("command not found:", "commande introuvable :")} {cmd}. {t("Type", "Tape")} <span className="text-[#d9ff5c] underline">help</span> {t("for list of commands.", "pour la liste des commandes.")}
          </p>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        command: cmd,
        output: outputNode,
      },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
  };

  return (
    <>
      {/* Floating launcher badge in bottom-right corner */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[90] hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#242426] text-white border border-[#ffffff20] shadow-xl hover:border-[#d9ff5c] transition-all cursor-pointer group backdrop-blur-md"
        title={t("Open Developer Terminal (Ctrl+K)", "Ouvrir le terminal (Ctrl+K)")}
      >
        <div className="w-2 h-2 rounded-full bg-[#d9ff5c] animate-pulse" />
        <Terminal size={14} className="text-[#d9ff5c]" />
        <span className="text-xs font-mono text-[#ffffff90] group-hover:text-white">
          Terminal
        </span>
      </motion.button>

      {/* Terminal Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md">
            {/* Backdrop click to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-[#1c1d1f] border border-[#ffffff15] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#242426] border-b border-[#ffffff10] select-none">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  <span className="text-xs font-mono text-[#ffffff60] ml-2">
                    wajih@terminal:~ (zsh)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-[#ffffff40] hidden sm:inline">
                    {t("ESC to close", "Échap pour fermer")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-md text-[#ffffff60] hover:text-white hover:bg-white/10 transition-colors cursor-pointer border-0 bg-transparent"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Terminal Logs & Output */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 font-mono min-h-[260px] text-sm">
                {history.map((item) => (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#ffffff60]">
                      <span className="text-[#d9ff5c]">wajih@portfolio:~$</span>
                      <span className="text-white font-medium">{item.command}</span>
                    </div>
                    <div className="pl-4 border-l border-white/10">{item.output}</div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              {/* Quick suggestion chips */}
              <div className="px-4 py-2 bg-[#242426]/70 border-t border-[#ffffff0a] flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono">
                <span className="text-[#ffffff40] shrink-0 mr-1">{t("Suggestions:", "Suggestions :")}</span>
                {COMMAND_HINTS.map((hint) => (
                  <button
                    key={hint}
                    type="button"
                    onClick={() => executeCommand(hint)}
                    className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#d9ff5c]/20 hover:text-[#d9ff5c] text-[#ffffff80] transition-colors border border-white/10 shrink-0 cursor-pointer"
                  >
                    {hint}
                  </button>
                ))}
              </div>

              {/* Interactive Command Input Form */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 px-4 py-3 bg-[#17181a] border-t border-[#ffffff15]"
              >
                <span className="text-[#d9ff5c] font-mono text-sm shrink-0">
                  wajih@portfolio:~$
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t("type a command or 'help'...", "tape une commande ou 'help'...")}
                  className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm outline-none border-0 placeholder-[#ffffff40]"
                />
                <button
                  type="submit"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-[#d9ff5c] hover:text-[#242426] text-white transition-colors cursor-pointer border-0"
                  title={t("Execute command", "Exécuter")}
                >
                  <CornerDownLeft size={13} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
