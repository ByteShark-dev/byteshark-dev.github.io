# ByteShark Portfolio

Production build for the ByteShark portfolio site, powered by Vite and Tailwind CSS.

`ByteShark_web` is the source repo. The old local `ByteShark_web_gh-pages` clone is no longer needed because GitHub Pages deployment is already automated from `main`.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The generated production files are written to `dist/`.

## GitHub Pages Deployment

This repository deploys to GitHub Pages through the workflow in `.github/workflows/deploy.yml`.

Typical deployment flow:

1. Commit source changes on `main`
2. Push to GitHub
3. Let GitHub Actions build `dist/` and publish it to Pages

## Aphidex Extraction

The standalone Aphidex landing is prepared in `aphidex-landing/` as a self-contained Vite project ready to move into its own repository and publish at `https://byteshark.app/aphidex/`.

## Mantenimiento de identidad digital

Las páginas informativas de servicios se generan con `node scripts/generate-service-pages.mjs`, a partir del catálogo vigente; los HTML producidos en `public/servicios/` y `public/nosotros/` se versionan. Regenerar el tarifario con `python scripts/generate-catalog-pdf.py` tras actualizar los conceptos. Mantener el sitemap limitado a URLs canónicas del dominio principal; Aphidex y Minty Goals disponen de subdominios oficiales.

Crédito de desarrollo en sitios nuevos de clientes: «Desarrollado por ByteShark.app · Software built for the next era». Logo local de 1em, enlace con `rel="nofollow"`; retiro opcional por $500 MXN, impuestos incluidos, pago único por sitio. Acordar antes de contratar y respetar los acuerdos previos.
