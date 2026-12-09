# Hocico — Landing

Sitio de marketing de [Hocico](https://hocico.ar), gestión simple para veterinarias.
Todos los botones de registro llevan a la app: [app.hocico.ar/register](https://app.hocico.ar/register).

**Stack:** Astro 6 (sitio 100 % estático) + Tailwind CSS 4 + el sistema de diseño de Hocico (clases `hc-`). Sin React.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera ./dist, listo para subir al hosting
```

## Estructura

```
src/
  layouts/
    Layout.astro            <head>: SEO, Open Graph y datos estructurados (JSON-LD)
    LegalLayout.astro       páginas legales
  pages/
    index.astro             la página principal
    terminos.astro          /terminos
    privacidad.astro        /privacidad
    404.astro               página de error
    llms.txt.ts             /llms.txt, resumen para asistentes de IA
    sitemap.xml.ts          /sitemap.xml
  components/
    Navbar.astro
    sections/               Hero, Features, Screenshots, Pricing, FAQ, Footer
    hocico/                 componentes del sistema: Button, Badge, Eyebrow, FeatureCard,
                            PricingCard, Icon, Logo, SquareGrid, BrandPhoto, BrowserFrame
  lib/
    contenido.ts            funcionalidades, preguntas frecuentes, textos de marca
    precios.ts              precios y días de prueba
    legal.ts                datos del titular para Términos y Privacidad
    links.ts                URL de la app y del registro, rutas legales
  styles/
    tokens.css              variables del sistema de diseño (colores, espacios, radios, tipografía)
    hocico.css              componentes CSS con prefijo hc-
    global.css              Tailwind + tokens + fuentes
  icons/                    íconos Lucide en SVG (se insertan inline con <Icon name="..." />)
  assets/                   logos, foto del hero y capturas de la app (Astro las pasa a WebP)
public/                     favicon, íconos PNG, og-image.jpg, robots.txt, .htaccess
scripts/imagenes/           plantillas y script para regenerar og-image e íconos PNG
```

## Contenido

- **Términos y Privacidad** viven en este sitio (`/terminos`, `/privacidad`); la app enlaza acá desde el registro.
  Datos del titular en `src/lib/legal.ts`.

- **Textos, funcionalidades y preguntas frecuentes:** `src/lib/contenido.ts`. La página, el JSON-LD y `/llms.txt` salen de ahí.
  Solo se describen funciones que la app tiene hoy.
- **Precios:** `src/lib/precios.ts`. Tienen que coincidir con la app (`supabase/functions/_shared/plans.ts`,
  `BillingView` y `legalData.ts`).
- **Íconos:** los SVG de `src/icons/` vienen del set de Lucide del sistema de diseño (trazo 1,75). Para sumar uno,
  copiá el SVG a esa carpeta y usalo con `<Icon name="nombre" />`.

## Imágenes

- **Capturas de la app** (`src/assets/capturas/`): se generan en el repo de la app con
  `npm run demo:seed && npm run demo:capturas` y se copian acá con el mismo nombre.
- **Foto del hero** (`src/assets/hero/`): imagen generada con IA, a modo ilustrativo.
- **og-image.jpg, icon-512.png y apple-touch-icon.png** (`public/`): se regeneran con
  `./scripts/imagenes/generar.sh` (necesita Google Chrome en macOS). Correrlo si cambia la foto, el logo o el título.

## SEO y GEO

- `<head>` con título, descripción, URL canónica, Open Graph y Twitter Card (`og-image.jpg`, 1200 × 630).
- Datos estructurados schema.org: `Organization`, `WebSite`, `SoftwareApplication` (con los dos planes en ARS)
  y `FAQPage`.
- `/sitemap.xml`, `/robots.txt` (permite buscadores y asistentes de IA) y `/llms.txt`.

## Deploy

Hosting estático en Hostinger (`hocico.ar`). Se sube el contenido de `dist/`, incluido `.htaccess`
(fuerza HTTPS, URLs limpias sin `.html`, página 404 y caché).
