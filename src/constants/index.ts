const navLinks = [
  {
    id: "cocktails",
    title: "Coquetéis",
  },
  {
    id: "about",
    title: "Sobre Nós",
  },
  {
    id: "menu",
    title: "Menu",
  },
  {
    id: "contact",
    title: "Contato",
  },
];

const cocktailLists = [
  {
    name: "Chapel Hill Shiraz",
    country: "AU",
    detail: "Garrafa",
    price: "$10",
  },
  {
    name: "Caten Malbec",
    country: "AU",
    detail: "Garrafa",
    price: "$49",
  },
  {
    name: "Rhino Pale Ale",
    country: "CA",
    detail: "750 ml",
    price: "$20",
  },
  {
    name: "Irish Guinness",
    country: "IE",
    detail: "600 ml",
    price: "$29",
  },
];

const mockTailLists = [
  {
    name: "Tropical Bloom",
    country: "BR",
    detail: "Garrafa",
    price: "$10",
  },
  {
    name: "Passionfruit Mint",
    country: "BR",
    detail: "Garrafa",
    price: "$49",
  },
  {
    name: "Citrus Glow",
    country: "CA",
    detail: "750 ml",
    price: "$20",
  },
  {
    name: "Lavender Fizz",
    country: "FR",
    detail: "600 ml",
    price: "$29",
  },
];

const featureLists = [
  "Misturas perfeitamente equilibradas",
  "Decorado à perfeição",
  "Sempre gelado",
  "Batido e mexido com maestria",
];

const goodLists = [
  "Ingredientes selecionados a dedo",
  "Técnicas exclusivas",
  "A arte de preparar coquetéis em ação",
  "Sabores recém-esmagados",
];

const openingHours = [
  { day: "Seg-qui", time: "11h - 00h" },
  { day: "Sexta", time: "11h - 02h" },
  { day: "Sábado", time: "09h - 02h" },
  { day: "Domingo", time: "09h - 01h" },
];

const socials = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
  },
  {
    name: "X (Twitter)",
    url: "https://x.com/",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
  },
];

const allCocktails = [
  {
    id: 1,
    name: "Mojito Clássico",
    image: "/images/drink1.png",
    title: "A essência do frescor em cada gole",
    description:
      "O Mojito Clássico combina rum branco, hortelã fresca amassada, suco de limão espremido na hora, açúcar e água com gás. Leve, refrescante e icônico, ele equilibra doçura e acidez com precisão.",
  },
  {
    id: 2,
    name: "Mojito de Framboesa",
    image: "/images/drink2.png",
    title: "Intensidade frutada com toque refrescante",
    description:
      "Uma versão vibrante do clássico: framboesas frescas amassadas se unem ao rum branco, hortelã e limão para criar uma bebida rubi, aromática e levemente ácida.",
  },
  {
    id: 3,
    name: "Brisa Violeta",
    image: "/images/drink3.png",
    title: "Elegância floral em um copo",
    description:
      "Inspirada nas infusões botânicas, a Brisa Violeta combina gin floral, elderflower e limão siciliano. A cor muda com o pH, criando um momento visual e sensorial à mesa.",
  },
  {
    id: 4,
    name: "Mojito de Curaçao",
    image: "/images/drink4.png",
    title: "Azul tropical, sabor que surpreende",
    description:
      "O Mojito de Curaçao traz a ousadia do licor azul caribenho ao frescor do rum e da hortelã. A cor vibrante e o toque cítrico fazem dele uma criação marcante.",
  },
];

export {
  navLinks,
  cocktailLists,
  mockTailLists,
  featureLists,
  goodLists,
  openingHours,
  socials,
  allCocktails,
};
