"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export type HeaderTheme = "dark" | "light";

interface SiteContextValue {
  headerTheme: HeaderTheme;
  setHeaderTheme: (theme: HeaderTheme) => void;
  quickInfoOpen: boolean;
  openQuickInfo: () => void;
  closeQuickInfo: () => void;
  scrollToFooter: () => void;
  lenisRef: React.RefObject<Lenis | null>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSiteContext(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteContext must be used inside SmoothScrollProvider");
  }
  return ctx;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [headerTheme, setHeaderTheme] = useState<HeaderTheme>("dark");
  const [quickInfoOpen, setQuickInfoOpen] = useState(false);

  // Initialize Lenis and sync with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll and refresh ScrollTrigger on route transitions
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setHeaderTheme("dark");
      setQuickInfoOpen(false);
    });
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname]);

  // Pause Lenis while Quick Info drawer is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (quickInfoOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [quickInfoOpen]);

  const openQuickInfo = useCallback(() => setQuickInfoOpen(true), []);
  const closeQuickInfo = useCallback(() => setQuickInfoOpen(false), []);

  const scrollToFooter = useCallback(() => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(maxScroll, {
        duration: 1.4,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: maxScroll, behavior: "smooth" });
    }
  }, []);

  return (
    <SiteContext.Provider
      value={{
        headerTheme,
        setHeaderTheme,
        quickInfoOpen,
        openQuickInfo,
        closeQuickInfo,
        scrollToFooter,
        lenisRef,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}
