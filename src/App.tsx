import { motion } from "framer-motion";
import type { LenisRef } from "lenis/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Skiper3 } from "@/components/skiper3";
import { GlobeDemo } from "@/components/GlobeDemo";
import { GoogleGeminiEffectDemo } from "@/components/GoogleGeminiEffectDemo";
import { KeyboardDemo } from "@/components/KeyboardDemo";
import { MacbookScrollDemo } from "@/components/MacbookScrollDemo";
import { TerminalDemo } from "@/components/TerminalDemo";
import { Skiper28 } from "@/components/skiper28";
import { Skiper31 } from "@/components/skiper31";
import { Skiper48 } from "@/components/skiper48";
import { Skiper58 } from "@/components/skiper58";

type Phase = "intro" | "leaving" | "gone";

export default function App() {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<LenisRef | null>(null);
  const [phase, setPhase] = useState<Phase>("intro");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // Lenis gives its instance a moment after mount, so catch it with a callback ref.
  const setLenisRef = useCallback((instance: LenisRef | null) => {
    lenisRef.current = instance;
    if (!instance?.lenis) return;
    if (phaseRef.current === "gone") {
      instance.lenis.start();
    } else {
      instance.lenis.stop();
    }
  }, []);

  const handleFinish = useCallback(() => setPhase("leaving"), []);

  // No scrolling until the pill is clicked and the intro has finished.
  useLayoutEffect(() => {
    if (phase === "gone") return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = prev;
    };
  }, [phase]);

  // Lenis does smooth scrolling on its own, so stop it too.
  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;
    if (phase === "gone") {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [phase]);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const lenis = lenisRef.current?.lenis;
    if (phase === "leaving") {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const target = Math.round(top + window.innerHeight * 0.55);
      window.scrollTo(0, target);
      lenis?.scrollTo(target, { immediate: true, force: true });
    } else if (phase === "gone") {
      const target = Math.round(window.innerHeight * 0.55);
      window.scrollTo(0, target);
      lenis?.scrollTo(target, { immediate: true, force: true });
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = setTimeout(() => setPhase("gone"), 750);
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <div className="w-full bg-background text-foreground">
      {phase !== "gone" && (
        <section className="relative h-screen w-full overflow-hidden">
          {phase === "intro" && <Skiper3 onFinish={handleFinish} />}
        </section>
      )}
      <div ref={contentRef}>
        <Skiper31 lenisRef={setLenisRef} />
      </div>
      <section className="h-screen w-full">
        <Skiper48 />
      </section>
      <section className="h-screen w-full">
        <Skiper58 />
      </section>
      <Skiper28 />
      <TerminalDemo />
      <MacbookScrollDemo />
      <KeyboardDemo />
      <GoogleGeminiEffectDemo />
      <GlobeDemo />
      {phase === "leaving" && (
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: "100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none fixed inset-0 z-50 bg-black"
        />
      )}
    </div>
  );
}
