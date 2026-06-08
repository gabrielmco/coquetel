import { useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import Lenis from "lenis";
import {
  Navbar,
  Hero,
  Cocktails,
  About,
  Art,
  Menu,
  Contact,
  ScrollToTop,
  CustomCursor,
  LoadingScreen,
  ScrollProgress,
} from "./components";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.055,
      orientation: "vertical",
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.055,
      touchInertiaExponent: 1.35,
      wheelMultiplier: 0.72,
      touchMultiplier: 0.95,
      overscroll: false,
      autoRaf: false,
    });

    document.documentElement.classList.add("lenis");
    lenis.on("scroll", ScrollTrigger.update);

    const tickerHandler = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerHandler);
    gsap.ticker.lagSmoothing(0);

    const anchorClickHandler = (event: Event) => {
      const link = event.currentTarget as HTMLAnchorElement;
      const hash = link.hash;
      if (!hash || hash === "#") return;

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, {
        duration: 1.45,
        easing: (t: number) => 1 - Math.pow(1 - t, 5),
        offset: 0,
      });
    };

    const anchorLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    anchorLinks.forEach((link) => link.addEventListener("click", anchorClickHandler));

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refreshId);
      anchorLinks.forEach((link) => link.removeEventListener("click", anchorClickHandler));
      document.documentElement.classList.remove("lenis");
      gsap.ticker.remove(tickerHandler);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <CustomCursor />
      <ScrollProgress />

      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>

      <main id="main-content">
        <Navbar />
        <div className="video-scroll-scene">
          <Hero />
          <Cocktails />
        </div>
        <About />
        <Art />
        <Menu />
        <Contact />
        <ScrollToTop />
      </main>
    </>
  );
};

export default App;
