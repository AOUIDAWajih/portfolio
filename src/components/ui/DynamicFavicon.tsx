"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "@/lib/useActiveSection";

const SECTION_TITLES: Record<string, string> = {
  home: "Wajih Aouida | Data Scientist and AI Engineer",
  "beyond-the-code": "Beyond the Code | Wajih Aouida",
  about: "About Me | Wajih Aouida",
  skills: "Skills & Tech Stack | Wajih Aouida",
  projects: "Featured Projects | Wajih Aouida",
  experience: "Experience & Journey | Wajih Aouida",
  github: "GitHub Activity | Wajih Aouida",
  contact: "Get in Touch | Wajih Aouida",
};

export default function DynamicFavicon() {
  const activeSection = useActiveSection();
  const activeSectionRef = useRef(activeSection);
  const isWelcomingRef = useRef(false);

  useEffect(() => {
    activeSectionRef.current = activeSection;
    if (document.hidden || isWelcomingRef.current) return;
    document.title = SECTION_TITLES[activeSection] || SECTION_TITLES.home;
  }, [activeSection]);

  useEffect(() => {
    const svgIconLink = document.querySelector<HTMLLinkElement>("link[type='image/svg+xml']");
    if (svgIconLink) {
      svgIconLink.href = "/favicon.svg?v=2";
    }

    let welcomeTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (welcomeTimeout) clearTimeout(welcomeTimeout);
        isWelcomingRef.current = false;
        document.title = "👋 Hey, come back! | Wajih";
      } else {
        isWelcomingRef.current = true;
        document.title = "Welcome back 🤍";

        welcomeTimeout = setTimeout(() => {
          isWelcomingRef.current = false;
          document.title =
            SECTION_TITLES[activeSectionRef.current] || SECTION_TITLES.home;
        }, 1800);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (welcomeTimeout) clearTimeout(welcomeTimeout);
    };
  }, []);

  return null;
}
