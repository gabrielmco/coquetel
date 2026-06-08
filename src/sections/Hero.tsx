import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";
import { ArrowRight } from "@phosphor-icons/react";

const Hero = () => {
  const videoShellRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useGSAP(() => {
    const heroSplit = new SplitText(".title", {
      type: "chars",
    });
    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));
    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      opacity: 0,
      ease: "expo.out",
      stagger: {
        each: 0.05,
        from: "random",
      },
    });

    const paragraphSplit = SplitText.create(".subtitle", {
      type: "lines",
    });
    gsap.from(paragraphSplit.lines, {
      yPercent: 100,
      opacity: 0,
      duration: 1.8,
      delay: 0.5,
      ease: "expo.out",
      stagger: 0.06,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".right-leaf", { y: 200 }, 0)
      .to(".left-leaf", { y: -200 }, 0);

    if (videoShellRef.current) {
      const videoShell = videoShellRef.current;

      const setVideoState = (state: "fixed" | "done") => {
        videoShell.classList.toggle("is-fixed", state === "fixed");
        videoShell.classList.toggle("is-done", state === "done");
      };

      setVideoState("fixed");

      ScrollTrigger.create({
        trigger: ".video-scroll-scene",
        start: "top top",
        end: "bottom top",
        invalidateOnRefresh: true,
        onEnter: () => setVideoState("fixed"),
        onEnterBack: () => setVideoState("fixed"),
        onLeave: () => setVideoState("done"),
        onLeaveBack: () => setVideoState("fixed"),
        onRefresh: (self) => {
          setVideoState(self.progress >= 1 ? "done" : "fixed");
        },
      });
    }

    if (videoRef.current) {
      const video = videoRef.current;

      const setupVideoScrub = () => {
        const finalFrame = Math.max(video.duration - 0.15, 0);

        gsap.to(video, {
          currentTime: finalFrame,
          ease: "none",
          scrollTrigger: {
            trigger: ".video-scroll-scene",
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
            onLeave: () => {
              video.currentTime = finalFrame;
            },
            onLeaveBack: () => {
              video.currentTime = 0;
            },
          },
        });

        gsap.delayedCall(0.2, () => ScrollTrigger.refresh());
      };

      if (video.readyState >= 1) {
        setupVideoScrub();
      } else {
        video.addEventListener("loadedmetadata", setupVideoScrub, { once: true });
        video.load();
      }
    }
  });

  return (
    <>
      <div className="video is-fixed" ref={videoShellRef}>
        <video ref={videoRef} muted playsInline preload="auto" src="/videos/output.mp4" aria-label="Mojito sendo preparado" />
      </div>

      <section id="hero">
        <h1 className="title">AURORA</h1>
        <img src="/images/hero-left-leaf.webp" alt="" aria-hidden="true" className="left-leaf hidden md:block" />
        <img src="/images/hero-right-leaf.webp" alt="" aria-hidden="true" className="right-leaf hidden md:block" />
        <div className="body">
          <div className="hero-copy">
            <p className="hero-eyebrow">Refrescante. Marcante. Clássico.</p>
            <div className="headline-row">
              <p className="subtitle hero-headline">
                Saboreie a Alma <br /> do Verão
              </p>
            </div>
          </div>

          <div className="view-cocktails">
            <p className="subtitle">
              Cada coquetel do nosso menu é uma fusão de ingredientes premium, criatividade artística e receitas atemporais, criados para encantar todos os seus sentidos.
            </p>
            <a href="#cocktails">
              <span>Explorar Coquetéis</span>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
