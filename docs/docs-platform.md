# Plataforma de documentación de Lendara

> Propuesta del 2026-12-05 para reemplazar GitBook (Shield) y las páginas TSX de `/docs` (Ramp) por un sitio de docs
> propio, gratuito y escalable. Referencias de diseño en Penpot: página **"Docs · Escritorio"**.
> Nada de esto está implementado: las decisiones D-1 a D-5 son del equipo.

---

## 1. Lo que tenemos hoy

| | Ramp | Shield |
|---|---|---|
| Dónde | `apps/web` → `/docs/[lang]/[[...slug]]` | GitBook (`lendara.gitbook.io/lendara-shield-docs`), con Git Sync desde `docs/gitbook/` |
| Formato | Páginas en TSX (`content/docs/es.tsx`, `en.tsx`, ~390 líneas cada una) | Markdown con bloques de GitBook (`{% hint %}`, `{% stepper %}`, tablas de tarjetas), Mermaid |
| Páginas | 7 por idioma | 9 por idioma |
| Idiomas | es / en | es / en (dos *spaces*) |
| Búsqueda | No | Sí (GitBook) |
| Costo | 0 | GitBook pago para lo que necesitamos |

Problemas:
- **Escribir docs en TSX no escala.** Cada página nueva es código; una persona que no programa no puede sumar una
  guía, y el diff de una corrección de texto se mezcla con JSX.
- **Dos sitios con dos diseños.** Quien pasa de Ramp a Shield cambia de herramienta, de buscador y de estilo: rompe
  la idea de "un solo lugar" de la auditoría (`docs/design-audit.md`, sección 2).
- **Sin búsqueda en Ramp**, y Shield la pierde si deja GitBook.

## 2. Recomendación

**Un solo sitio de documentación, con un espacio separado por producto.** Como GitBook con varios *spaces* o como las
docs de Stripe: mismo header, mismo buscador y mismos componentes; cada producto con su propia barra lateral, su
inicio y su color de acento.

```
docs.<dominio>/                       Inicio de las docs: elegir producto
docs.<dominio>/ramp/es/...            Espacio de Ramp (vino)
docs.<dominio>/shield/es/...          Espacio de Shield (crimson)
docs.<dominio>/tokenizacion/...       Cuando exista
```

Por qué un solo sitio y no uno por producto:

1. **Un lugar, cada pieza con su papel.** Es el principio que ya decidimos para toda la marca. El header, la búsqueda
   y los componentes son de Lendara; lo que cambia por producto es el contenido y el acento.
2. **Se mantiene una vez.** Un diseño, un deploy, una configuración de seguridad. Con dos sitios, cada mejora (búsqueda,
   accesibilidad, modo móvil) se hace dos veces y diverge.
3. **Búsqueda entre productos.** Quien busca "trustline" encuentra la respuesta de Ramp y la de Shield, cada una
   etiquetada con su producto. Se puede filtrar por producto.
4. **Los productos se conectan.** Ramp entrega USDC que Shield puede volver privado: las guías que cruzan productos
   necesitan vivir juntas.
5. **Escala sin rediseñar.** Un producto nuevo es una carpeta nueva con su `meta.json`; no un sitio nuevo.

Separado sí queda: el **contenido** de cada producto (su carpeta, su barra lateral, su inicio, sus idiomas) y su
**acento** (Ramp vino `#A61848`, Shield crimson, Tokenización tinta media `#2D4866`).

## 3. Motor: Fumadocs (decisión D-3)

| Opción | Costo | Encaja con nuestro stack | Notas |
|---|---|---|---|
| **Fumadocs** | Gratis, MIT | Next.js 16, React 19, Tailwind 4: el mismo de `apps/web` | MDX, búsqueda local (Orama, sin servicio externo), i18n, `llms.txt`, páginas de API desde OpenAPI (`fumadocs-openapi`). Versión 16.19 publicada el 2026-12-04. |
| Nextra 4 | Gratis | Next.js | Más opinado en el diseño; menos control para aplicar nuestro branding. |
| Docusaurus / Starlight | Gratis | React aparte / Astro | Otro stack para mantener; el equipo ya trabaja en Next. |
| Mintlify, GitBook | Pago | — | Descartados por costo. |
| Seguir con TSX propio | Gratis | Sí | No escala (sección 1). |

**Por qué Fumadocs:**
- Mismo stack que `apps/web`: reutilizamos `design-tokens.css`, las fuentes y los primitivos sin traducirlos.
- Separa el motor (`fumadocs-core`: contenido, búsqueda, árbol de páginas) de la interfaz (`fumadocs-ui`). Podemos
  usar la interfaz y pisar las piezas que no siguen la marca, o armar la nuestra sobre el motor con los componentes de
  Penpot. Recomiendo empezar con `fumadocs-ui` con nuestros tokens y reemplazar solo lo necesario.
- **Las dos APIs ya tienen `openapi.yaml`.** `fumadocs-openapi` genera la referencia de endpoints desde ese archivo:
  la referencia nunca queda desactualizada respecto del contrato.
- Búsqueda estática: el índice se arma al compilar y corre en el navegador. Sin claves, sin servicio de terceros.

⚠️ Esto **revierte la decisión del 2026-10-11** ("docs con páginas propias en TSX, sin Fumadocs"). Ese día eran 7 páginas
de un solo producto; ahora son dos productos, dos idiomas y la necesidad de que cualquiera del equipo pueda escribir.
AGENTS.md pide preguntar antes de sumar dependencias: es la decisión D-3.

## 4. Dónde vive (decisión D-2)

Recomendación: **un repo nuevo `Lendara-Org/lendara-docs`** (o, si el equipo arma la home de Lendara, un repo
`lendara-web` con la home y las docs juntas).

```
lendara-docs/
├── app/                      Next.js: layout de docs, inicio, búsqueda
├── components/docs/          Callout, Steps, Cards, CodeTabs, Endpoint… (los de Penpot)
├── content/
│   ├── ramp/
│   │   ├── es/  meta.json, index.mdx, quickstart.mdx, …
│   │   └── en/
│   ├── shield/
│   │   ├── es/
│   │   └── en/
│   └── shared/               Lo que es de Lendara: testnet, glosario, cómo pedir ayuda
├── openapi/                  Copias de los openapi.yaml de cada producto (las trae el CI)
└── design-tokens.css         Copia literal del de Shield, como en apps/web
```

- **Por qué no dentro de `lendara-monorepo` o `lendara-shield`:** las docs de los dos productos quedarían en el repo de
  uno solo, y el otro equipo tendría que hacer PRs a un repo ajeno para corregir su documentación.
- **Cómo no se desactualiza:** cada producto mantiene su `openapi.yaml` (fuente de verdad); un workflow del repo de
  docs lo copia cuando cambia. El texto de las guías se actualiza con un PR en `lendara-docs`, enlazado desde el PR del
  producto (se agrega a la plantilla de PR: "¿Cambia algo de las docs?").
- **Migración:** `/docs/*` de Ramp redirige a `docs.<dominio>/ramp/*`; el `DOCS_URL` de Shield pasa a
  `docs.<dominio>/shield`.

## 5. Arquitectura de información

Cada producto usa las mismas cuatro secciones en la barra lateral, para que quien conoce una docs se mueva en la otra:

| Sección | Para qué | Ramp | Shield |
|---|---|---|---|
| **Empezar** | Entender y lograr el primer resultado | Introducción, Antes de empezar (trustline), Inicio rápido, Tarjetas de prueba | Lendara Shield (intro), Ejecutar localmente, Verificación en testnet |
| **Guías** | Tareas concretas | Widget, Integrar desde una wallet (SEP-24) | Escenarios |
| **Referencia** | Buscar un dato exacto | API `/v1` (desde OpenAPI), SDK `@lendara/ramp`, Widget `@lendara/widget`, Estados | API (desde OpenAPI), Shield Protocol |
| **Conceptos y recursos** | Contexto y límites | Sandbox y producción | Arquitectura técnica, Modelo de amenazas, Plan de pruebas, Roadmap |

Equivalencias con GitBook para migrar Shield sin perder nada:

| GitBook | Componente MDX |
|---|---|
| `{% hint style="info\|warning\|danger\|success" %}` | `<Callout tone="…">` |
| `{% stepper %}{% step %}` | `<Steps><Step>` |
| `<table data-view="cards">` | `<Cards><Card href>` |
| ` ```mermaid ` | `<Mermaid>` dibujado en el navegador con la marca; `mermaid` solo se carga en páginas con diagramas (a SVG al compilar exigiría un navegador headless en el build) |
| Código con título | Bloque de código con título, pestañas (npm / pnpm) y botón copiar |
| Dos *spaces* por idioma | `content/<producto>/<lang>/` con selector de idioma |

## 6. Seguro y profesional

- **Sitio estático.** Todas las páginas se generan al compilar; no hay servidor que atacar ni secretos en runtime.
- **Sin scripts de terceros** (ni analítica ni chat por defecto) y una CSP estricta como la de Shield
  (`apps/web/src/lib/csp.ts` en `lendara-shield`).
- **Ejemplos sin secretos:** las keys de ejemplo son `lnd_test_…` truncadas; `gitleaks` corre también en este repo.
- **Accesible:** `<html lang>` por idioma, foco visible, búsqueda con teclado (⌘K / Ctrl K), saltar al contenido,
  contraste AA (ya medido en la auditoría).
- **Para agentes:** Fumadocs genera `llms.txt` y una versión Markdown de cada página. Un dev que integra con un agente de
  IA recibe la docs limpia.

## 7. Skills de diseño (de las estrellas de GitHub)

Las estrellas nuevas son *skills* para agentes, no librerías: no entran al sitio ni suman dependencias de runtime.
Ayudan a que lo que construyamos con agentes sea profesional y se entienda. **El branding de Lendara manda siempre**:
ninguna de estas skills puede elegir colores, fuentes ni estilo.

| Repo | Qué usar | Para qué | Veredicto |
|---|---|---|---|
| `jakubkrehel/skills` | `better-interface`, `better-accessibility`, `better-writing`, `better-layout`, `interface-review` | Revisar pantallas y PRs: accesibilidad, claridad del texto, jerarquía. Ya usamos `better-ui`, `better-motion` y `better-typography`. | ✅ Recomendada |
| `emilkowalski/skills` | `review-animations`, `remove-animations`, `break-ui`, `fix-layout-shift`, `learn-taste` | Motion con criterio (nuestra regla: un solo momento animado), probar con datos extremos, saltos de layout. `learn-taste` convierte cada corrección de diseño en una regla de `DESIGN.md`. | ✅ Recomendada |
| `VoltAgent/awesome-design-md` | La idea de `DESIGN.md` | Escribir **nuestro** `DESIGN.md` (tokens, recetas, voz) desde Penpot y AGENTS.md §7, para que cualquier agente siga la marca. No copiar el de otra marca. | ✅ Recomendada (como formato) |
| `addyosmani/agent-skills` | `/a11y`, `/webperf`, `/review` | Auditorías de accesibilidad y rendimiento antes de publicar. | ✅ Útil |
| `Nutlope/hallmark` | Solo `audit` (no `build` ni `redesign`) | Detecta "señales de IA" (eyebrow sobre cada título, etc.). Sus 50 temas reemplazan la marca: no usarlos. | ⚠️ Solo auditoría |
| `Leonxlnx/taste-skill`, `nextlevelbuilder/ui-ux-pro-max-skill` | — | Generan su propia dirección de arte o su propio sistema de diseño. Ya tenemos uno y es obligatorio. | ❌ Chocan con la marca |
| `scrolltide/ai-studio-skill`, `greensock/gsap-skills` | — | Escenas de scroll y WebGL. Contradicen "un solo momento animado" y suman peso. | ❌ No para las docs ni el producto |
| `google-labs-code/stitch-skills`, `figma/mcp-server-guide` | — | Requieren Stitch (API key de Google) o Figma; nuestro diseño vive en Penpot. | ❌ No aplica |

Instalar cualquier skill es sumar una herramienta: según AGENTS.md §5.2, se decide en equipo (D-5).

## 8. Plan de implementación

1. **Decisiones** D-1 a D-5 (abajo).
2. **Penpot** (hecho como referencia): página "Docs · Escritorio".
   - **Componentes** (carpeta `Docs` de la librería, cada uno con su nota de uso): Callout (variantes Info,
     Advertencia, Peligro, Éxito), Código, Pasos, Tarjeta, Endpoint, Tabla, Búsqueda, Barra lateral, En esta página,
     Paginación, Selector de producto. Reusan el Header y el Footer de producto.
   - **Pantallas:** Inicio de las docs (elegir producto), Ramp · Inicio rápido (1440), Shield · Modelo de amenazas
     (1440, mismo diseño con el acento de Shield), Búsqueda ⌘K, y móvil a 390 px (página y menú abierto).
   - Lo que no se dibujó y sale de los componentes: referencia de API completa, páginas en inglés, 404 de docs.
3. **Esqueleto** (`lendara-docs`): Next 16 + Fumadocs, tokens y fuentes, header de producto con "Docs", layout de tres
   columnas, búsqueda, selector de producto e idioma, 404.
4. **Componentes MDX** de la sección 5, cada uno igual a su referencia en Penpot.
5. **Migrar Shield** (9 páginas × 2 idiomas): reemplazar los bloques de GitBook por componentes. Redirigir GitBook.
6. **Migrar Ramp** (7 páginas × 2): de TSX a MDX. Sumar "Antes de empezar" (H-DC1 de la auditoría). Redirigir `/docs`.
7. **Referencia de API** desde los dos `openapi.yaml`.
8. **Verificación:** lint, build, links rotos, búsqueda en los dos idiomas, 390 px sin scroll horizontal, teclado.

## Estado (2026-12-05)

- **D-1 y D-3 decididas:** un solo sitio con Fumadocs.
- **Sitio hecho** en el repo `Lendara-Org/lendara-docs` (mergeado en `main`, PR #1; reemplazó las notas de marca de
  octubre): Next 16.5, Fumadocs 16.19, es/en, pestañas Ramp y Shield, búsqueda local, `llms.txt` / `.md` por página,
  marca de Lendara. Contenido: Ramp (8 páginas) y Shield completo (9 páginas migradas desde GitBook), en los dos
  idiomas. Lint, typecheck y build en verde; probado a 1440 y 390 px. Lo pendiente está en su `AGENTS.md`. El deploy
  queda para decidir en equipo.
- **Referencia de API** generada desde los dos `openapi.yaml` (`fumadocs-openapi` 12.6): Ramp (Lendara API, SEP-24,
  SEP-10, SEP-1) y Shield (Onboarding, Intents, Audit, ASP, Service), de solo lectura, en los dos idiomas y con su
  versión Markdown para agentes.
- **Diagramas Mermaid** de Shield dibujados con la marca (dependencia `mermaid` 12.4, cargada solo donde hace falta).
- **Diferencia con Penpot:** los bloques de código quedaron claros (tema de Fumadocs) en lugar del fondo tinta de la
  referencia, para que la página se vea más liviana. Si el equipo prefiere el fondo tinta, se cambia el tema de código.

## 9. Decisiones abiertas

- **D-1 · ¿Un sitio con espacios por producto o un sitio por producto?** Recomendación: un sitio (sección 2).
- **D-2 · ¿Dónde vive?** ✅ Decidido el 2026-12-05: el repo existente `Lendara-Org/lendara-docs`, con su contenido viejo reemplazado.
- **D-3 · ¿Fumadocs?** Recomendación: sí; revierte la decisión del 2026-10-11 (sección 3).
- **D-4 · ¿Qué dominio?** Mientras no haya dominio propio: un proyecto de Vercel `lendara-docs` con su URL. Ojo con el
  límite de 32 caracteres del `home_domain` de Stellar si alguna vez se usa para el `stellar.toml` (no debería).
- **D-5 · ¿Qué skills instalamos?** Recomendación: `jakubkrehel/skills` y `emilkowalski/skills`, y escribir nuestro
  `DESIGN.md` (sección 7).
