import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create("#about h2", {
      type: "words",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top center",
      },
    });

    tl.from(titleSplit.words, {
      opacity: 0,
      duration: 1,
      yPercent: 100,
      ease: "expo.out",
      stagger: 0.02,
    }).from(
      ".top-grid div, .bottom-grid div",
      {
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        stagger: 0.04,
      },
      "-=0.5"
    );
  });

  return (
    <div id="about">
      <div className="mb-16 md:px-0 px-5">
        <div className="content">
          <div className="md:col-span-8">
            <p className="badge">Coquetelaria de Elite</p>
            <h2>
              Onde cada detalhe importa <span className="text-white">-</span>
              do preparo à guarnição
            </h2>
          </div>
          <div className="sub-content">
            <p>
              Cada coquetel que servimos é um reflexo da nossa obsessão pelos detalhes, do primeiro amassar de ingredientes até a guarnição final. Esse cuidado transforma um simples drink em algo memorável.
            </p>
            <div>
              <p className="md:text-3xl text-xl font-bold">
                <span>4.5</span>/5
              </p>
              <p className="text-sm text-white-100">Mais de 12.000 clientes satisfeitos</p>
            </div>
          </div>
        </div>
      </div>

      <div className="top-grid">
        <div className="md:col-span-3 group">
          <img src="/images/abt1.png" alt="Bartender finalizando um coquetel com guarnição" loading="lazy" decoding="async" />
        </div>
        <div className="md:col-span-6 group">
          <img src="/images/abt2.png" alt="Bartender preparando um coquetel na coqueteleira" loading="lazy" decoding="async" />
        </div>
        <div className="md:col-span-3 group">
          <img src="/images/abt5.png" alt="Taça elegante de coquetel em close" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="bottom-grid">
        <div className="md:col-span-8">
          <img src="/images/abt3.png" alt="Três coquetéis artesanais sobre o balcão" loading="lazy" decoding="async" />
        </div>
        <div className="md:col-span-4">
          <img src="/images/abt4.png" alt="Ingredientes frescos para coquetéis vistos de cima" loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  );
};

export default About;
