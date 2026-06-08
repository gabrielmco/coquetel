import { openingHours, socials } from "../constants";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import { InstagramLogo, XLogo, FacebookLogo, ArrowUpRight } from "@phosphor-icons/react";

const Contact = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create("#contact h2", { type: "words" });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#contact",
        start: "top center",
      },
      ease: "power1.inOut",
    });

    tl.from(titleSplit.words, {
      opacity: 0,
      yPercent: 100,
      stagger: 0.05,
      duration: 0.8,
    })
      .from(
        ".contact-tagline",
        { opacity: 0, yPercent: 20, duration: 0.6 },
        "-=0.4"
      )
      .from(".cta-btn", { opacity: 0, yPercent: 20, duration: 0.5 }, "-=0.3")
      .from(
        ".contact-grid > div",
        { opacity: 0, yPercent: 30, stagger: 0.08, duration: 0.6 },
        "-=0.2"
      )
      .to(
        "#f-right-leaf",
        { y: "-50", duration: 0.6, ease: "power1.inOut" },
        "<"
      )
      .from(
        "#f-left-leaf",
        { y: "50", duration: 0.6, ease: "power1.inOut" },
        "<"
      );
  });

  const getIcon = (name: string) => {
    switch (name) {
      case "Instagram":
        return <InstagramLogo size={22} weight="fill" aria-hidden="true" />;
      case "X (Twitter)":
        return <XLogo size={22} weight="fill" aria-hidden="true" />;
      case "Facebook":
        return <FacebookLogo size={22} weight="fill" aria-hidden="true" />;
      default:
        return null;
    }
  };

  return (
    <footer id="contact">
      <img
        src="/images/footer-left-leaf.webp"
        alt=""
        id="f-left-leaf"
        aria-hidden="true"
      />
      <img
        src="/images/footer-right-leaf.webp"
        alt=""
        id="f-right-leaf"
        aria-hidden="true"
      />

      <div className="contact-top">
        <h2>Viva a noite<br />perfeitamente</h2>
        <p className="contact-tagline">
          Reserve sua mesa e descubra coquetéis autorais num ambiente único.<br />
          Cada noite no Velvet Lounge é uma experiência inesquecível.
        </p>
        <a
          href="mailto:contato@velvetlounge.com"
          className="cta-btn"
          aria-label="Fazer reserva por e-mail"
        >
          Fazer reserva
          <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>

      <div className="contact-bottom">
        <div className="contact-grid">
          <div>
            <h3>Localização</h3>
            <p>456 Velvet Blvd. #404<br />Los Angeles, CA 90210</p>
          </div>

          <div>
            <h3>Contato</h3>
            <p>
              <a href="tel:+15559876543" className="hover:text-yellow transition-colors">(555) 987-6543</a>
              <br />
              <a href="mailto:contato@velvetlounge.com" className="hover:text-yellow transition-colors">
                contato@velvetlounge.com
              </a>
            </p>
          </div>

          <div>
            <h3>Horário</h3>
            {openingHours.map((time) => (
              <p key={time.day}>
                <span className="text-white/45 me-2">{time.day}</span>
                {time.time}
              </p>
            ))}
          </div>

          <div>
            <h3>Redes sociais</h3>
            <div className="social-icons">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  {getIcon(social.name)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-footer-bar">
          <p>© {new Date().getFullYear()} Velvet Lounge. Todos os direitos reservados.</p>
          <p className="opacity-40">Feito com elegância e paixão</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
