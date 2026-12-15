"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "@/app/libs/gsap.js";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export default function useSmoothScroll(options = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    // 1. Create the Lenis instance
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      ...options, // lets you override settings from the component
    });

    lenisRef.current = lenis;

    // 2. Tell ScrollTrigger whenever Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update);

    // 3. Drive Lenis from GSAP's ticker
    const update = (time) => {
      lenis.raf(time * 1000); // GSAP gives seconds, Lenis wants ms
    };
    gsap.ticker.add(update);

    // 4. Prevent GSAP from "catching up" after lag
    gsap.ticker.lagSmoothing(0);

    // 5. Refresh the ScrollTrigger after setup
    ScrollTrigger.refresh();

    // 5. Cleanup
    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      ScrollTrigger.killAll();
      lenisRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return lenisRef;
}