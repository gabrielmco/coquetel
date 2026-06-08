import { useMediaQuery } from "react-responsive";
import { featureLists, goodLists } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CheckCircle } from "@phosphor-icons/react";

const Art = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const start = isMobile ? "top 20%" : "top top";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#art",
        start,
        end: "bottom center",
        scrub: 1.5,
        pin: true,
      },
    });

    tl.to(".will-fade", { opacity: 0, stagger: 0.2, ease: "power1.inOut" })
      .to(".masked-img", {
        scale: 1.3,
        maskPosition: "center",
        webkitMaskPosition: "center",
        maskSize: "400%",
        webkitMaskSize: "400%",
        duration: 1,
        ease: "power1.inOut",
      })
      .to("#masked-content", { opacity: 1, duration: 1, ease: "power1.inOut" });

    gsap.delayedCall(0.25, () => tl.scrollTrigger?.refresh());
  });

  return (
    <section id="art" aria-labelledby="art-heading">
      <div className="art-inner container mx-auto h-full pt-20">
        <h2 id="art-heading" className="will-fade">
          Perfeição
        </h2>
        <div className="content">
          <ul className="space-y-4 will-fade">
            {goodLists.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <CheckCircle weight="fill" size={24} className="text-yellow flex-shrink-0" aria-hidden="true" />
                <p>{feature}</p>
              </li>
            ))}
          </ul>
          <div className="cocktail-img">
            <img src="/images/under-img.webp" alt="Coquetel servido em copo alto com hortelã fresca" className="abs-center masked-img size-full object-contain" />
          </div>
          <ul className="space-y-4 will-fade">
            {featureLists.map((feature) => (
              <li key={feature} className="flex items-center justify-start gap-2">
                <CheckCircle weight="fill" size={24} className="text-yellow flex-shrink-0" aria-hidden="true" />
                <p className="md:w-fit w-60">{feature}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="masked-container">
          <h2 className="will-fade">Perfeição</h2>
          <div id="masked-content">
            <h3>Feito com arte, servido com paixão</h3>
            <p>Isso não é apenas um drink. É um momento cuidadosamente elaborado para você.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Art;
