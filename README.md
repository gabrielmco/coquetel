# Velvet Lounge

![Hero Screenshot](hero-screenshot.png)


Site de coquetelaria premium feito com React, Tailwind CSS v4, GSAP e Lenis. A experiência combina tipografia editorial, vídeo sincronizado ao scroll, máscaras animadas, navegação responsiva e microinterações.

## Stack

- React 19
- Vite 7
- Tailwind CSS 4 com `@tailwindcss/vite`
- GSAP com `ScrollTrigger` e `SplitText`
- Lenis para smooth scroll
- Phosphor Icons

## Rodar localmente

```bash
npm install
npm run dev
```

## Validar

```bash
npm run lint
npm run build
```

## Notas de qualidade

- Lenis é desativado automaticamente quando o usuário prefere movimento reduzido.
- O site inclui skip link, foco visível, metadados SEO/Open Graph e Schema.org.
- Imagens decorativas usam `alt=""` e `aria-hidden="true"`.
- Textos em português foram normalizados para UTF-8.
