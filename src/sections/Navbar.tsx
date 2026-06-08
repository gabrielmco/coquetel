import { useState } from "react";
import { navLinks } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    tl.fromTo(
      "nav",
      { "--nav-bg": "rgba(10, 10, 10, 0)" },
      {
        "--nav-bg": "rgba(10, 10, 10, 0.72)",
        duration: 0.8,
        ease: "power1.inOut",
      }
    );
  });

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className="site-nav" aria-label="Navegação principal">
        <div className="nav-inner">
          <a href="#hero" className="brand-link" onClick={handleNavClick}>
            <span className="brand-mark">
              <img src="/images/velvet-mark.svg" alt="Velvet Lounge" />
            </span>
            <span className="brand-copy">
              <span className="brand-name">Velvet Lounge</span>
              <span className="brand-kicker">Cocktail atelier</span>
            </span>
          </a>

          <ul className="nav-links hidden md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.title}</a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={`hamburger md:hidden${isOpen ? " open" : ""}`}
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`mobile-menu-overlay${isOpen ? " open" : ""}`} aria-hidden={!isOpen}>
        <button
          type="button"
          className={`absolute top-6 right-6 z-[220] hamburger open ${isOpen ? "" : "hidden"}`}
          onClick={() => setIsOpen(false)}
          aria-label="Fechar menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav aria-label="Navegação móvel">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={handleNavClick}>
              {link.title}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Navbar;
