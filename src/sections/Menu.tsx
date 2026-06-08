import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { allCocktails } from "../constants/index";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

const Menu = () => {
  const contentRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(() => {
    gsap.fromTo("#title", { opacity: 0 }, { opacity: 1, duration: 1 });
    gsap.fromTo(
      ".cocktail img",
      { opacity: 0, xPercent: -100, scale: 0.7 },
      {
        xPercent: 0,
        opacity: 1,
        duration: 1,
        scale: 1,
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      ".details h2",
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      ".details p",
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        ease: "power1.inOut",
      }
    );
  }, [currentIndex]);

  const goToSlide = (index: number) => setCurrentIndex((index + allCocktails.length) % allCocktails.length);
  const getCocktailAt = (indexOffset: number) => allCocktails[(currentIndex + indexOffset + allCocktails.length) % allCocktails.length];
  const currentCocktail = getCocktailAt(0);
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <img src="/images/slider-left-leaf.webp" alt="" id="m-left-leaf" aria-hidden="true" />
      <img src="/images/slider-right-leaf.webp" alt="" id="m-right-leaf" aria-hidden="true" />
      <h2 id="menu-heading" className="sr-only">
        Menu de coquetéis
      </h2>
      <nav className="cocktail-tabs" aria-label="Navegação de coquetéis">
        {allCocktails.map((cocktail, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={cocktail.id}
              type="button"
              aria-pressed={isActive}
              className={`${isActive ? "text-white border-white" : "text-white/50 border-white/50"}`}
              onClick={() => goToSlide(index)}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      <div className="content">
        <div className="arrows">
          <button
            type="button"
            className="prevBtn flex items-center gap-2 text-left"
            onClick={() => goToSlide(currentIndex - 1)}
            aria-label={`Ver ${prevCocktail.name}`}
          >
            <CaretLeft size={32} className="text-white/50 hover:text-white transition-colors" aria-hidden="true" />
            <span className="hidden md:inline-block">{prevCocktail.name}</span>
          </button>
          <button
            type="button"
            className="nextBtn flex items-center gap-2 text-right"
            onClick={() => goToSlide(currentIndex + 1)}
            aria-label={`Ver ${nextCocktail.name}`}
          >
            <CaretRight size={32} className="text-white/50 hover:text-white transition-colors" aria-hidden="true" />
            <span className="hidden md:inline-block">{nextCocktail.name}</span>
          </button>
        </div>
        <div className="cocktail">
          <img src={currentCocktail.image} className="object-contain" alt={currentCocktail.name} />
        </div>
        <div className="recipe">
          <div ref={contentRef} className="info">
            <p>Receita de:</p>
            <p id="title">{currentCocktail.name}</p>
          </div>
          <div className="details">
            <h2>{currentCocktail.title}</h2>
            <p>{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
