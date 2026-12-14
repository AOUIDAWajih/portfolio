"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

export type Lang = "en" | "fr";

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** t("English", "Français") : renvoie le texte dans la langue choisie. */
  t: (en: string, fr: string) => string;
}

const STORAGE_KEY = "portfolio-lang";

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: (en) => en,
});

// Petit store externe : useSyncExternalStore utilise l'anglais pendant l'hydratation puis la vraie langue,
// ce qui évite les écarts entre le HTML du serveur et celui du navigateur.
const listeners = new Set<() => void>();
let override: Lang | null = null;

function readLang(): Lang {
  if (override) return override;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
    if (navigator.language?.toLowerCase().startsWith("fr")) return "fr";
  } catch {
    /* stockage indisponible : anglais */
  }
  return "en";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    override = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    listeners.forEach((l) => l());
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, t: (en, fr) => (lang === "fr" ? fr : en) }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

import { personal as personalEn, projects as projectsEn, experience as experienceEn, navLinks as navLinksEn } from "@/lib/data";
import { personalFr, navLabelsFr, experienceFr, projectsFr } from "@/lib/data.fr";

/** Contenu de data.ts dans la langue courante. */
export function useLocalizedData() {
  const { lang } = useLang();
  return useMemo(() => {
    if (lang === "en") {
      return {
        personal: { ...personalEn, ctaLabel: personalEn.ctaExplore?.label ?? "Explore My Work" },
        projects: projectsEn,
        experience: experienceEn,
        navLinks: navLinksEn,
      };
    }
    return {
      personal: {
        ...personalEn,
        role: personalFr.role,
        badge: personalFr.badge,
        heroLine1: personalFr.heroLine1,
        heroLine2: personalFr.heroLine2,
        subtitle: personalFr.subtitle,
        location: personalFr.location,
        ctaLabel: personalFr.ctaLabel,
      },
      projects: projectsEn.map((p) => {
        const fr = projectsFr[p.id];
        return fr ? { ...p, tag: fr.tag, subtitle: fr.subtitle, description: fr.description } : p;
      }),
      experience: experienceEn.map((e, i) => {
        const fr = experienceFr[i];
        return fr ? { ...e, title: fr.title, company: fr.company, description: fr.description } : e;
      }),
      navLinks: navLinksEn.map((l) => ({ ...l, label: navLabelsFr[l.label] ?? l.label })),
    };
  }, [lang]);
}
