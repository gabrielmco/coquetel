import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: Props) => {
  const screenRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLParagraphElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    const logo = logoRef.current;
    const barFill = barFillRef.current;
    if (!screen || !logo || !barFill) return;

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.set(screen, { yPercent: 0 })
      .to(logo, {
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
      })
      .to(
        barFill,
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.inOut",
        },
        "-=0.3"
      )
      .to(logo, {
        opacity: 0,
        yPercent: -20,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(
        screen,
        {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        },
        "-=0.2"
      );
  }, [onComplete]);

  return (
    <div id="loading-screen" ref={screenRef}>
      <p className="loading-logo" ref={logoRef}>
        Velvet Lounge
      </p>
      <div className="loading-bar-track">
        <div className="loading-bar-fill" ref={barFillRef} />
      </div>
    </div>
  );
};

export default LoadingScreen;
