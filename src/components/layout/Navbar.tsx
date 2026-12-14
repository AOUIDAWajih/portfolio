"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useLang, useLocalizedData } from "@/lib/i18n";
import { scrollToTarget } from "@/lib/motion";
import { useActiveSection } from "@/lib/useActiveSection";
import { Menu, X, FileDown } from "lucide-react";

// Mapping of all page sections to their corresponding visible navbar item
const SECTION_TO_NAV_MAP: Record<string, string> = {
  home: "home",
  "beyond-the-code": "about",
  about: "about",
  skills: "skills",
  projects: "projects",
  experience: "experience",
  github: "experience",
  contact: "contact",
};

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const { navLinks } = useLocalizedData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const observedSection = useActiveSection();
  const [manualOverride, setManualOverride] = useState<string | null>(null);
  const scrolledRef = useRef(false);

  const activeSection = manualOverride ?? (SECTION_TO_NAV_MAP[observedSection] || observedSection);

  // Clear manual click override once the shared observer catches up
  useEffect(() => {
    if (!manualOverride) return;
    const mapped = SECTION_TO_NAV_MAP[observedSection] || observedSection;
    if (mapped === manualOverride) {
      const id = window.requestAnimationFrame(() => setManualOverride(null));
      return () => window.cancelAnimationFrame(id);
    }
  }, [observedSection, manualOverride]);

  // Close mobile menu on Escape key press
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    let frame = 0;

    const updateScrolled = () => {
      const nextScrolled = window.scrollY > 20;
      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScrolled();
      });
    };

    frame = window.requestAnimationFrame(() => {
      frame = 0;
      updateScrolled();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const mappedId = SECTION_TO_NAV_MAP[id] || id;
    setManualOverride(mappedId);

    scrollToTarget(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "py-3"
            : "py-5"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-6 flex items-center justify-between rounded-2xl transition-all duration-300 ${
            scrolled
              ? "bg-[#ebeff5]/80 backdrop-blur-xl border border-[#24242215] shadow-lg shadow-[#24242208]"
              : "bg-transparent"
          }`}
          style={{ padding: scrolled ? "12px 24px" : "0 24px" }}
        >
          {/* Brand Logo */}
          <Link
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shrink-0">
              <svg
                viewBox="0 0 130 130"
                className="w-8 h-8 drop-shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                fill="none"
              >
                <rect
                  x="10"
                  y="30"
                  width="110"
                  height="70"
                  rx="35"
                  ry="35"
                  stroke="#242426"
                  strokeWidth="11"
                  fill="none"
                />
                <circle cx="47" cy="65" r="14" fill="#242426" />
                <circle cx="83" cy="65" r="14" fill="#242426" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm whitespace-nowrap tracking-tight text-[#242426] leading-none group-hover:text-black transition-colors">
                Wajih Aouida
              </span>
              <span className="font-mono text-[10px] whitespace-nowrap text-[#4d4f57] leading-none mt-1">
                {t("AI/ML Data Engineer", "Ingénieur Data IA/ML")}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative whitespace-nowrap px-3 lg:px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 select-none ${
                  activeSection === link.href.replace("#", "")
                    ? "text-[#242426]"
                    : "text-[#4d4f57] hover:text-[#26352A]"
                }`}
              >
                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#DCE8D3] rounded-full -z-0"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* CTA & Resume */}
          <div className="hidden lg:flex items-center gap-2.5">
            <motion.a
              href="https://www.linkedin.com/in/wajihaouida-data/" target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#242426] rounded-full border border-[#24242220] hover:border-[#242426] bg-white/80 transition-all cursor-pointer shadow-2xs"
              title={t("View my LinkedIn profile", "Voir mon profil LinkedIn")}
            >
              <FileDown size={13} className="text-[#4d4f57]" />
              <span>LinkedIn</span>
            </motion.a>

            <div
              className="inline-flex items-center rounded-full border border-[#24242220] bg-white/80 p-0.5 text-[11px] font-semibold"
              role="group"
              aria-label="Language"
            >
              {(["en", "fr"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer border-0 ${
                    lang === l ? "bg-[#242426] text-white" : "bg-transparent text-[#4d4f57] hover:text-[#242426]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <motion.button
              type="button"
              onClick={() => handleNavClick("#contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden xl:inline-flex whitespace-nowrap items-center justify-center px-4 py-2 bg-[#242426] text-white text-xs font-semibold rounded-full hover:bg-[#1b1b1d] transition-colors cursor-pointer border-0"
            >
              {t("Get in touch →", "Me contacter →")}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-[#242426] border-0 bg-transparent cursor-pointer hover:bg-[#24242210] transition-colors"
            aria-label={t("Toggle menu", "Ouvrir le menu")}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-4 right-4 z-[100] bg-[#ebeff5]/95 backdrop-blur-xl border border-[#24242215] rounded-2xl shadow-xl p-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activeSection === link.href.replace("#", "")
                      ? "bg-[#DCE8D3] text-[#26352A]"
                      : "bg-transparent text-[#737D70] hover:bg-[#24242210]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-[#24242210]">
                {(["en", "fr"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase cursor-pointer border ${
                      lang === l ? "bg-[#242426] text-white border-[#242426]" : "bg-white text-[#4d4f57] border-[#24242220]"
                    }`}
                  >
                    {l === "en" ? "English" : "Français"}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-[#24242210]">
                <a
                  href="https://www.linkedin.com/in/wajihaouida-data/" target="_blank" rel="noopener noreferrer"
                  className="flex-1 py-3 text-center bg-white border border-[#24242220] text-[#242426] text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileDown size={14} className="text-[#4d4f57]" />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleNavClick("#contact")}
                  className="flex-[2] py-3 bg-[#242426] text-white text-xs font-semibold rounded-xl text-center border-0 cursor-pointer"
                >
                  {t("Get in touch →", "Me contacter →")}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
