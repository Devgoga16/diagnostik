# Diagnostika · Web (Astro)

Landing de Diagnostika Centro Psicológico, hecha con [Astro](https://astro.build) y lista para publicar en Vercel.

## Comandos

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm install`     | Instala dependencias                       |
| `npm run dev`     | Servidor local en `http://localhost:4321`  |
| `npm run build`   | Genera el sitio estático en `dist/`        |
| `npm run preview` | Sirve `dist/` para revisarlo antes de subir |

## Dónde se edita cada cosa

| Qué                                              | Archivo                          |
| ------------------------------------------------ | -------------------------------- |
| Teléfono, WhatsApp, correo, dirección, horario   | `src/data/site.ts`               |
| Servicios, equipo, preguntas frecuentes, valores | `src/data/content.ts`            |
| Artículos, campañas, talleres y eventos          | `src/content/informa/*.md`       |
| Secciones de la landing                          | `src/components/*.astro`         |
| Estilos                                          | `src/styles/global.css`          |
| Interacciones (menú, filtros, formulario)        | `src/scripts/main.ts`            |
| Redirecciones de la web antigua                  | `vercel.json`                    |

### Publicar algo en "Diagnostika Informa"

Crea un archivo `.md` en `src/content/informa/`. El nombre del archivo será la URL (`/informa/nombre-del-archivo/`):

```md
---
title: "Título de la publicación"
excerpt: "Resumen corto para la tarjeta."
type: articulo        # articulo | campana | taller | evento
image: "https://..."  # foto de portada
date: 2026-12-01
cta: "Texto que llegará por WhatsApp"   # opcional
draft: false          # true para ocultarla
---

Contenido en Markdown...
```

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio. Vercel detecta Astro solo (build `npm run build`, salida `dist`).
3. En **Settings → Domains**, agrega `diagnostika.com.pe` y `www.diagnostika.com.pe`, y configura en el proveedor del dominio los registros DNS que Vercel indique. El certificado SSL se genera automáticamente.

`vercel.json` redirige las URLs de la web antigua (WordPress) a las nuevas para no perder posicionamiento en Google.

## Pendientes antes de publicar

- [ ] Fotos y datos reales del equipo (`src/data/content.ts`, `teamIsPlaceholder = false`).
- [ ] Confirmar correo oficial (`src/data/site.ts`).
- [ ] Reemplazar campaña, taller y charla de ejemplo por publicaciones reales.
- [ ] Revisar los 3 artículos migrados con el equipo del centro.
- [ ] Confirmar duración de sesión y atención virtual en las preguntas frecuentes.

La carpeta `legacy-html/` guarda la versión HTML original de la propuesta y `propuesta/` el PDF y la cotización; ninguna se publica.
