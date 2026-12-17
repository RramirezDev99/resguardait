# ResguardaIT.lat

Sitio web de ResguardaIT construido con **Astro 7 + Tailwind CSS 4**, desplegado en **Cloudflare Pages**.

---

## Estructura del proyecto

```
resguardait/
├── public/                 # Archivos estáticos (se copian tal cual)
│   ├── animacion/          # Animación de marca independiente
│   ├── favicon.svg         # ⭐ Escudo de la marca (también lo usa Logo.astro)
│   ├── og.png              # Imagen al compartir el enlace
│   └── _redirects          # Direcciones antiguas
├── src/
│   ├── components/         # Header, Footer, Logo, Plans, Comparison, Steps, CTA…
│   ├── layouts/            # BaseLayout (HTML + SEO) y BlogPost
│   ├── content/blog/       # Artículos en Markdown
│   ├── pages/              # Cada archivo = una URL
│   ├── styles/global.css   # Colores y tipografías de la marca
│   ├── content.config.ts   # Esquema del blog
│   ├── date.ts             # Formato de fechas del blog
│   └── consts.ts           # ⭐ Textos, pólizas, precios, servicios y contacto
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── wrangler.jsonc          # Despliegue: Cloudflare publica dist/ como sitio estático
```

**Regla clave:** casi todo el contenido editable vive en `src/consts.ts`. Cambiar un servicio, un plan o el correo de contacto no requiere tocar el HTML.

---

## Desarrollo local

Requiere Node 22.

```bash
npm install       # instala dependencias
npm run dev       # servidor local en http://localhost:4321
npm run build     # genera el sitio estático en dist/
npm run preview   # previsualiza el build
npm run check     # revisa los tipos
```

---

## Marca

- Nombre: **ResguardaIT**, con IT en mayúsculas y sin espacio.
- Verde `#17B898` (con texto oscuro encima) y verde oscuro `#0F7D68` (fondos con texto blanco y texto verde sobre blanco).
- Fondo oscuro `#090C17`, paneles `#141B32`.
- Títulos en Sora, texto en IBM Plex Sans, cifras pequeñas en IBM Plex Mono.

---

## Deploy en Cloudflare Pages + GitHub

### 1. Subir el proyecto a GitHub

```bash
cd resguardait
git init
git add .
git commit -m "Estructura inicial del sitio"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/resguardait.git
git push -u origin main
```

### 2. Conectar Cloudflare Pages

1. Panel de Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Autoriza GitHub y selecciona el repositorio `resguardait`
3. Configura el build:

   | Campo | Valor |
   |---|---|
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Node version | `22` (variable `NODE_VERSION`) |

4. **Save and Deploy**

### 3. Apuntar el dominio

En el proyecto de Pages → **Custom domains** → **Set up a custom domain** → `resguardait.lat`.
Como el dominio ya está en Cloudflare, los registros DNS se crean solos. Repite para `www.resguardait.lat` si quieres esa variante.

> Elimina el `index.html` antiguo del despliegue anterior para que no haya dos versiones compitiendo por la misma ruta.

### A partir de aquí

Cada `git push` a `main` publica automáticamente. Las ramas generan URLs de preview, así que puedes revisar cambios antes de que lleguen a producción.

> `wrangler.jsonc` le indica a Cloudflare qué publicar: la carpeta `dist/` como sitio estático, con la página 404 del sitio. El campo `name` debe coincidir con el nombre del Worker en el panel.

---

## Añadir un artículo al blog

Crea `src/content/blog/mi-articulo.md`:

```markdown
---
title: "Título del artículo"
description: "Resumen breve para Google y redes sociales."
pubDate: 2026-08-10
tags: ["dominios"]
draft: false
---

Contenido en Markdown.
```

El archivo aparece automáticamente en `/blog` y su URL es `/blog/mi-articulo`.
Usa `draft: true` para escribirlo sin publicarlo.

---

## Animación de marca

Son dos piezas independientes:

- **Hero** — `src/components/BrandAnimation.astro`, usado en `src/pages/index.astro`. Es solo CSS: un ciclo de 9.6 s en bucle que escala con el ancho de su contenedor. Las alertas y sus textos están en el array `alerts` del propio componente. Con `prefers-reduced-motion` muestra la ilustración fija.
- **Página completa** — `public/animacion/index.html`, servida tal cual en `/animacion/`. Son las cuatro escenas (28 s) con pausa y salto entre escenas. Lleva `noindex`, no pasa por el build y carga sus fuentes desde Google Fonts. Se puede compartir el enlace o incrustar con `<iframe src="/animacion/">`.

---

## Añadir una página nueva

Crea el archivo en `src/pages/`. Por ejemplo `src/pages/nosotros.astro`:

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import PageHead from '@/components/PageHead.astro';
---

<BaseLayout title="Nosotros" description="Quiénes somos.">
  <PageHead title="Nosotros" text="Quiénes somos." />
  <section>
    <div class="wrap sec">
      <p>Contenido…</p>
    </div>
  </section>
</BaseLayout>
```

Luego añádela al menú en el array `NAV` de `src/consts.ts`.
