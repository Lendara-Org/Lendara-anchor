# Auditoría de diseño, contenido y UX · Lendara

> Revisión del 2026-12-04 sobre la rama `feat/web-brand-ramp` (con los cambios sin commitear), el clon de Lendara Shield
> y el archivo "Lendara" de Penpot. No se cambió código. La guía para crear piezas vive en Penpot, en la página
> **"Lendara · Guía para crear piezas"**.
>
> Cómo leer cada hallazgo: **qué** pasa, **por qué** importa, **propuesta**, **prioridad** (P0 frena la sinergia o la
> claridad; P1 importante; P2 pulido), **esfuerzo** (S, M o L) y **dónde** se implementa (código, Penpot o ambos).
> Los números de línea son del árbol de trabajo actual.

---

## 1. Resumen

**Veredicto:** la base visual ya es una sola (tokens, botones, campos, tipografías y escenas son los de Shield), pero
**la marca todavía no se siente "un solo lugar"**. Tres razones: cada pieza tiene su propio header y footer, cada
producto se describe con varias frases distintas, y las páginas de producto repiten la misma estructura en lugar de
contar lo que necesita cada público. Lo bueno: el tono es honesto (estado real, sin métricas inventadas), el widget
cubre todos sus estados y Ramp ya tiene casi todas las piezas para diferenciarse.

Los hallazgos más importantes:

1. **Hay cuatro headers y cinco footers distintos.** Home, Web / Shield y Web / Tokenización usan `LendaraHeader`
   (Productos, Por qué Lendara, Recursos, Contacto). Ramp usa la barra de producto "Lendara | Ramp". La app de Shield
   usa "Lendara Shield" sin menú de productos. Docs y dashboard no tienen footer. Quien pasa de un producto a otro
   siente que cambió de sitio. (H-X1, H-X2)
2. **El menú "Todos los productos" no existe en móvil y Shield no lo tiene.** En Ramp se oculta por debajo de 1024 px
   (`site-header.tsx:55`). En la app de Shield no existe. Desde Shield no hay forma de llegar a Ramp. (H-X3)
3. **Cada producto tiene entre 2 y 5 frases que lo describen.** Ramp aparece como "Moneda local a USDC, dentro de tu
   app", "Cobra en moneda local", "Cobra en moneda local y recibe dólares digitales" y "Moneda local a dólares
   digitales, dentro de tu app". "Cobra" además describe mal el producto: el integrador no cobra; su usuario recibe
   USDC. (H-X4)
4. **La landing de Ramp copia la composición de Shield.** Mismo bloque de "dos formas de entrar", mismo banner final y
   la misma línea `SEP-1 / SEP-10 / SEP-24 · Stellar Testnet`. Lo único que solo Ramp tiene, las **tarjetas de prueba**,
   no aparece en la landing. (H-R1, H-R2)
5. **Hay frases que prometen más de lo que existe.** "Cada paso llega a tu app como evento" cuando los webhooks no
   están; "Protegido por Lendara" en el widget de un sandbox; "en segundos" en la demo, cuando el escenario demorado
   tarda 30 s. AGENTS.md §1 pide decir solo lo verificable. (H-R4, H-W5, H-D2)
6. **El widget habla como si siempre lo abriera una wallet y usa jerga.** "Vuelve a iniciar el depósito desde tu
   wallet" aparece aunque lo haya abierto una app; "Un anchor debe saber quién compra" y "Esperando trustline" no los
   entiende quien está pagando. (H-W1, H-W2, H-W3)
7. **Accesibilidad básica:** `<html lang="en">` en todas las páginas en español (`apps/web/src/app/layout.tsx:16`),
   foco de campos casi invisible (`ui.tsx:68`), objetivos táctiles de 17 a 32 px y un 404 genérico en inglés. (H-A1 a
   H-A5)
8. **Penpot y código no coinciden en reglas ya decididas:** el dashboard de Penpot está en español (AGENTS.md dice
   inglés) y los montos en español se escriben de tres formas distintas. (H-P1 a H-P4)

---

## 2. Principios del sistema Lendara

Estas reglas son las que hacen que todo se sienta de un mismo lugar sin que las páginas sean copias.

### 2.1 Siempre igual en todos los productos

| Elemento | Regla | Evidencia |
|---|---|---|
| Paleta madre | Tinta `#20344D`, tinta 2 `#51647A`, papel `#FFFFFF`, neblina `#F5F8FC`, pizarra `#EAF0F8`, línea `#D9E2EC`. Pantallas blancas. | Penpot "DS / Marca · Lendara y sus productos", `design-tokens.css` (copia literal de Shield) |
| Color de acción | Un solo color en botones y links: `#C21852` (5,9:1 sobre blanco). Nunca el acento del producto en un botón. | Penpot "Paleta madre"; AGENTS.md §7 |
| Isotipo | Crimson `#E22366`, siempre a la izquierda de "Lendara" en Sora 600. | `product-bar.tsx:129`, Shield `site-header.tsx:28` |
| Tipografías | Sora 600 títulos, Inter texto y montos (`tabular-nums`), Geist Mono para direcciones, hashes, claves, tarjetas y código. | Penpot "DS / Tipografía, motion y voz"; `fonts.ts` |
| Controles | Botón de 48 px, radio 10; campo con etiqueta arriba; avisos y píldoras con tokens de estado, nunca con el color de marca. | `ui.tsx` = Shield `primitives.tsx` |
| Movimiento | Un solo momento animado por página (el hero). Con "reducir movimiento", todo a 0 ms. | Penpot "Movimiento"; `globals.css` |
| Voz | Español neutro con tú, sin voseo ni regionalismos. Frases cortas. Un nombre por destino en cada botón. Solo datos reales. | Penpot "Voz y tono" |
| Esqueleto | Header con el mismo lockup, el mismo menú de productos, el mismo selector de idioma y el mismo badge de red. Footer con la misma línea de estado. | Hoy no se cumple: ver H-X1 y H-X2 |

### 2.2 Lo que cambia por producto, y por qué

Solo cambia **el acento y la escena**. El acento marca "dónde estás"; la escena le da personalidad al hero sin tocar
los controles.

| Pieza | Acento (texto y marcas) | Escena (solo rellenos) | Motivo | Nunca |
|---|---|---|---|---|
| Home Lendara | Tinta y crimson solo en el isotipo | "Aurora Lendara": mezcla suave de las tres líneas | Las tres piezas juntas | Que un producto domine el color |
| Lendara Ramp | Vino `#A61848` (7,4:1) | Durazno `#FFE9D9` → `#F0D3DC` → `#D28CA3`, manchas de vino 50 %, damasco `#FFB36B` 50 %, vino profundo `#7A1035` 35 % | Rieles, flechas, chips CRC · ARS · CLP, estados que avanzan | Vino sólido de fondo; durazno o damasco como texto |
| Lendara Shield | Crimson `#E22366` / `#C21852` | Rosa con coral `#FF6255` y damasco | Dos vistas del mismo pago, desenfoque, carriles | Decir que Shield hace KYC |
| Lendara Tokenización | Tinta media `#2D4866` | Neblina → acero `#9FB3CB`, damasco solo en la moneda del escrow | Ficha del activo, etapas del escrow | Rentabilidad, socios o fechas sin publicar |

**Por qué así:** el color de acción común hace que el usuario sepa siempre "qué se puede tocar", vaya donde vaya. El
acento distinto le dice en qué producto está. Si el acento llegara a los botones, cada producto tendría su propio
lenguaje de interacción y se perdería la sinergia.

### 2.3 Cada página compone sus secciones según su público y su trabajo

El esqueleto es el mismo; **el contenido entre header y footer no**. Antes de copiar una sección de otro producto,
pregúntate: ¿esta persona necesita esto para dar el siguiente paso?

| Pieza | Para quién | Su trabajo | Secciones que le sirven | Lo que no lleva |
|---|---|---|---|---|
| Home | Quien decide (fundador, PM, equipo de negocio) | Elegir el producto correcto o hablar con el equipo | Hero con una promesa, una pieza por problema, cómo se combinan, cómo empezar, preguntas, tres puertas | Código, nombres de endpoints, escenas de un solo producto |
| Landing de Ramp | Dev integrador y dev de wallet | Llegar a su primer depósito de prueba | Hero con transferencia verificable, cómo funciona (quién hace qué), dos formas de integrar, **tarjetas de prueba**, qué recibe tu app, estado actual, crear proyecto | El comparador de Shield, el "Por qué Lendara" de la home |
| Landing de Shield | Equipos de wallets y anchors, y quien audita | Entender qué ve el público y qué ve el auditor | Comparador de vistas, carriles dentro/fuera de la cadena, niveles de integración, lo que conviene saber | Tarjetas de prueba, monedas como argumento principal |
| Tokenización | Dueño de un activo | Contar su caso al equipo | Hero honesto ("Próximamente"), qué hace el prototipo, contacto | Código, testnet, cifras |
| Docs de Ramp | Dev ya decidido | Integrar sin dudas | Requisitos primero, pasos numerados, referencia | Escenas, frases de marketing |
| Dashboard | Dev con proyecto | Copiar la clave y ver sus pagos | Clave, transacciones, tarjetas de prueba | Repetir el inicio rápido completo |
| Widget | Persona que paga | Pagar con confianza | Monto, datos, pago, revisar, estado | Jerga de Stellar, marketing |
| Demo | Dev evaluando | Ver una integración real de punta a punta | La app del integrador y su código | La barra de Lendara (es la app de otro) |

---

## 3. Hallazgos por superficie

### 3.1 Transversal: header, menú de productos, footers y nombres

**H-X1 · Cuatro headers distintos para una misma marca** · P0 · M · Penpot y código
- **Qué:** `LendaraHeader` en Penpot "Lendara · Escritorio" → Web / Home A, Web / Shield y Web / Tokenización
  (Productos, Por qué Lendara, Recursos, Contacto, "Hablar con el equipo"). Barra de producto "Lendara | Ramp" en
  Web / Ramp y en todas las pantallas de Ramp (`site-header.tsx`). `SiteHeader` de la app de Shield ("Lendara Shield"
  en una sola palabra, sin menú: Shield `site-header.tsx:27-30`). En Penpot "Componentes · Lendara" hay además un
  `SiteHeader` de Shield **con** "Todos los productos", que el código no tiene.
- **Por qué importa:** el header es lo primero que se ve y lo que más se repite. Si cambia de forma entre productos,
  la persona siente que salió de Lendara. Web / Shield y Web / Ramp están en la misma página de Penpot y ya no se
  parecen.
- **Propuesta:** dos variantes de un mismo componente.
  - **Header Lendara** (solo Home): lockup "Lendara", menú Productos (el mismo componente del menú de productos),
    Recursos, Contacto, idioma, "Hablar con el equipo".
  - **Header de producto** (todas las páginas de un producto: landing, docs, app): lockup "Lendara | Producto" con el
    nombre en su acento, links del producto al centro, a la derecha: "Todos los productos", badge de red, idioma y CTA.
  - Web / Shield y Web / Tokenización pasan a usar el header de producto (son páginas de un producto).
  - La app de Shield adopta el lockup "Lendara | Shield" y el menú.
- **Criterio:** cualquier pantalla de producto muestra el mismo lockup y el mismo menú en el mismo lugar.

**H-X2 · Cinco footers** · P1 · M · Penpot y código
- **Qué:** footer completo de Lendara ("10 · Footer" en Penpot: Productos, Recursos, Contacto, correo, ©); footer corto
  de Ramp (`landing.tsx:202-217`: una línea + Docs, Dashboard, Código fuente); footer de una línea de Shield (Shield
  `[lang]/layout.tsx:48`); widget ("Protegido por Lendara…"); docs y dashboard **sin footer**.
- **Por qué importa:** el footer es donde la gente busca "¿quién está detrás?" y "¿qué más hay?". Sin footer, las
  docs no tienen salida a los otros productos ni aviso de sandbox.
- **Propuesta:**
  - Páginas de marketing (home y landings de producto): el footer completo de Lendara, con la columna Productos y una
    primera línea de estado propia de cada producto ("Lendara Ramp · Sandbox en Stellar testnet. No se mueve dinero
    real." / "Lendara Ramp · Sandbox on Stellar testnet. No real money moves.").
  - Docs y dashboard: footer corto (línea de estado + Productos + GitHub).
  - Widget: se queda con su pie propio (ver H-W5).

**H-X3 · El menú de productos desaparece en móvil y falta en Shield** · P0 · S · código
- **Qué:** `site-header.tsx:55` envuelve el menú en `hidden lg:block`: por debajo de 1024 px no existe. Medido a
  390 px en `/es`: no hay ningún `summary` visible. La app de Shield no tiene menú. `LENDARA_HOME_URL` es `null`
  (`site.ts:9`), así que tampoco hay link a la home.
- **Por qué importa:** es la única puerta entre productos. Sin ella, cada producto es un callejón sin salida.
- **Propuesta:** en móvil, el menú pasa a la segunda fila junto a los links (o como ícono de 44 px con el mismo
  panel). Agregarlo a Shield. Publicar la home y llenar `LENDARA_HOME_URL`.
- **Criterio:** a 390 px se puede abrir "Todos los productos" y llegar a Shield y a la home.

**H-X4 · Una sola frase por producto** · P0 · S · Penpot y código
- **Qué:** frases distintas para lo mismo:
  - Ramp: "Moneda local a USDC, dentro de tu app." (`product-bar.tsx:89`, ProductTile); "Moneda local a USDC" (DS ·
    Componentes → Menú de productos); "Cobra en moneda local y recibe dólares digitales." (ProductMenu en Componentes ·
    Lendara); "Cobra en moneda local" (Home 04, 09); "Moneda local a dólares digitales, dentro de tu app." (Redes).
  - Shield: "Pagos privados, con auditoría cuando hace falta." / "Pagos privados con auditoría".
  - Tokenización: "Abre tu negocio a inversores." / "Activos reales para inversores".
- **Por qué importa:** si cada pieza lo dice distinto, nadie recuerda qué hace el producto. "Cobra" además es falso
  para Ramp: el integrador no cobra; su usuario paga y recibe USDC en su propia wallet.
- **Propuesta:** una frase larga y una corta por producto, y se usan siempre.

  | Producto | Frase (es) | Frase (en) | Corta (es / en) |
  |---|---|---|---|
  | Ramp | Moneda local a USDC, dentro de tu app. | Local currency to USDC, inside your app. | Moneda local a USDC / Local currency to USDC |
  | Shield | Pagos privados, con auditoría cuando hace falta. | Private payments, with audit when needed. | Pagos privados con auditoría / Private payments with audit |
  | Tokenización | Abre tu negocio a inversores. | Open your business to investors. | Igual + "Próximamente" / "Coming soon" |

  En la home, la primera mención puede aclarar: "USDC (dólares digitales)".

**H-X5 · Tres versiones del menú de productos** · P1 · S · Penpot
- **Qué:** "ProductMenu" (Componentes · Lendara: con "Conectar", "Ver la documentación", "Hablar con el equipo"),
  "Navegación / Menú de productos" (DS · Componentes) y "Componente · Todos los productos" (Ramp · Escritorio). El
  código sigue a la segunda.
- **Propuesta:** dejar un solo componente principal en "DS · Componentes" y que los demás sean instancias. Contenido:
  título "Productos de Lendara", una fila por producto (ícono, nombre, frase corta, estado: "Estás aquí", "Abrir →",
  "Próximamente") y "Ir al inicio de Lendara →".

**H-X6 · El badge de red dice cosas distintas** · P1 · S · ambos
- **Qué:** "Sandbox" (Ramp), "Testnet" (Shield app), "TESTNET" (Navegación / Barra de producto), "Testnet de Stellar"
  en eyebrows, "Entorno de pruebas" y "red de pruebas" en textos.
- **Por qué importa:** el mismo elemento, en el mismo lugar, debería decir lo mismo. Hoy un dev puede creer que
  "Sandbox" y "Testnet" son entornos distintos.
- **Propuesta:** badge "Testnet" en todos los headers (es la red, y vale para los tres productos). La palabra
  "sandbox" queda para describir el entorno de Ramp en el texto ("el sandbox de Ramp simula los pagos"). Para la
  persona que paga: "Entorno de pruebas". Ver pregunta abierta P-2.

**H-X7 · Títulos de pestaña sin el producto** · P2 · S · código
- **Qué:** `apps/web/src/app/layout.tsx:6` usa `"%s · Lendara"`: las docs salen como "Inicio rápido · Docs ·
  Lendara". La descripción (`:7`) está solo en inglés. Shield usa "… · Lendara Shield".
- **Propuesta:** plantilla `"%s · Lendara Ramp"` y descripción por idioma.

**H-X8 · La línea "SEP-1 / SEP-10 / SEP-24 · Stellar Testnet" se repite en Shield y Ramp** · P1 · S · ambos
- **Qué:** igual en `landing.tsx:197` y en Shield `page.tsx:76`. La home dice "Ramp y Shield usan SEP-1, SEP-10 y
  SEP-24" (Home → 08 FAQ).
- **Por qué importa:** en Ramp es cierto (el anchor expone esos endpoints). En Shield, según su propio texto, los
  anchors trabajan con Shield "a través de SEPs estándar", pero Shield no es el anchor. Si no se puede verificar, no
  va (AGENTS.md §1).
- **Propuesta:** en Ramp mantenerla. En Shield, reemplazarla por lo que sí expone (por ejemplo "API HTTP · Stellar
  Testnet") después de confirmarlo con quien mantiene Shield. Corregir la FAQ de la home en el mismo cambio.

### 3.2 Home Lendara (Penpot "Web / Home A / 1440")

**H-H1 · El trío de productos se repite cuatro veces** · P1 · M · Penpot
- **Qué:** "03 Problema" (tres tarjetas, una por producto), "04 Productos" (tres), "06 Combinaciones" (tres) y
  "09 Cierre" (tres puertas). "05 Por qué" vuelve a mostrar los chips SEP que ya están en "02 Estándares".
- **Por qué importa:** quien lee siente que la página da vueltas. Cada sección debería avanzar un paso.
- **Propuesta:** unir 03 y 04 en "Una pieza para cada problema" (cada tarjeta abre con el problema en una línea y sigue
  con el producto). Quitar los chips SEP de 05. Mantener 06 (combinaciones: es lo único que solo la home explica) y
  09 (puertas de salida).

**H-H2 · Regionalismo** · P2 · S · Penpot
- **Qué:** "Hecho para cómo se mueve el dinero acá" (05 Por qué). "Acá" es rioplatense; la regla es español neutro.
- **Propuesta:** "Hecho para cómo se mueve el dinero en Latinoamérica" / "Built for how money moves in Latin America".

**H-H3 · "Construido sobre estándares abiertos" lista paquetes que no son estándares** · P2 · S · Penpot
- **Qué:** la tira 02 incluye `@lendara/ramp` y `@lendara/widget`.
- **Propuesta:** dejar Stellar, SEP-1, SEP-10, SEP-24, USDC. Los paquetes van en "07 Cómo empezar", donde ya están.

**H-H4 · "Panel" en la home, "Dashboard" en el producto** · P2 · S · Penpot
- **Qué:** 04 Productos dice "Panel con el estado de cada pago"; el header de Ramp dice "Dashboard".
- **Propuesta:** "Dashboard con el estado de cada pago" (es el nombre que el dev verá al hacer clic).

**H-H5 · Contacto con un correo de Gmail** · P2 · S · Penpot
- **Qué:** `lendaraprotocol@gmail.com` en el footer, la home, Shield y Tokenización.
- **Por qué importa:** para una empresa de infraestructura financiera, un correo gratuito resta confianza.
- **Propuesta:** ver pregunta abierta P-5.

### 3.3 Landing de Ramp (`apps/web/src/components/landing`, Penpot "Web / Ramp / 1440")

**H-R1 · Falta la sección que solo Ramp tiene: las tarjetas de prueba** · P0 · M · ambos
- **Qué:** las cuatro tarjetas (aprobado, KYC rechazado, pago no recibido, demorado) solo aparecen como una frase en
  "Estado actual". En docs, dashboard y widget son centrales.
- **Por qué importa:** es la promesa "como en Stripe" de AGENTS.md §1 y lo que diferencia a Ramp de una página de
  Shield con otro color.
- **Propuesta:** sección nueva "Prueba cada resultado antes de integrar" / "Try every outcome before you integrate":
  las cuatro tarjetas con el número en Geist Mono, el resultado y la píldora de estado (mismos colores que el widget,
  `card-step.tsx:10-15`). Bajada: "Cada tarjeta de prueba fuerza un final distinto. Así ves cómo responde tu app
  cuando algo sale mal." / "Each test card forces a different ending, so you see how your app reacts when something
  goes wrong."

**H-R2 · Orden de secciones copiado de Shield** · P1 · M · ambos
- **Qué:** hoy: hero → Qué vas a integrar (dos tarjetas, igual que "Dos formas de entrar" de Shield) → Sabes dónde
  está tu plata → Cómo funciona → Estado actual → banner final igual al de Shield.
- **Por qué importa:** un dev necesita primero entender el flujo y después elegir cómo integrarse. Hoy elige antes de
  saber qué pasa.
- **Propuesta (orden):** 1) hero; 2) Cómo funciona (los 4 pasos, cada uno con quién lo hace: tu servidor, el widget,
  el usuario, Ramp); 3) Dos formas de integrar; 4) Prueba cada resultado (H-R1); 5) Lo que recibe tu app (une
  "Sabes dónde está…" con "Los estados que ve tu app"); 6) Estado actual; 7) banner "Pruébalo en cinco minutos".

**H-R3 · "Plata" y un título que no dice qué hace** · P1 · S · código
- **Qué:** `es.ts:41` "Sabes dónde está tu plata, siempre". "Plata" es regional y "siempre" es más de lo que se puede
  prometer en un sandbox.
- **Propuesta:** "Siempre sabes en qué paso está cada depósito" / "You always know which step each deposit is in".

**H-R4 · "Llega a tu app como evento" sin webhooks** · P0 · S · código
- **Qué:** `es.ts:44`: "Cada paso de la transferencia llega a tu app como evento". Los webhooks están "En desarrollo"
  en la misma página.
- **Por qué importa:** un dev backend lo lee como webhooks, lo busca en las docs y no está. Es una afirmación que no se
  puede verificar (AGENTS.md §1).
- **Propuesta:** título "Cada cambio de estado, en tu app" / "Every status change, in your app"; texto "En el
  navegador, con los callbacks del widget. En tu servidor, con `GET /v1/transactions/{id}`." / "In the browser
  through the widget callbacks. On your server through `GET /v1/transactions/{id}`."

**H-R5 · "Pendiente" pintado como vencido** · P1 · S · código
- **Qué:** `landing.tsx:122` usa `tone="expired"` (amarillo de advertencia) para "Pendiente".
- **Por qué importa:** el color de estado tiene que decir lo mismo en todas partes; en el widget el amarillo es
  "Vencida".
- **Propuesta:** `tone="processing"` para "Pendiente" y sumar "Vencida" con `tone="expired"`, como en el dashboard.

**H-R6 · Copy escrita y sin usar** · P2 · S · código
- **Qué:** `hero.points`, `hero.tertiary` ("Ver la demo"), `hero.footnote` (`es.ts:14-21`) e `integrate.cta`
  (`es.ts:60`) no se usan en `landing.tsx`. La landing no tiene link a la demo fuera del header.
- **Propuesta:** usar "Ver la demo ↗" como tercer link del hero (la demo es la mejor prueba) y borrar el resto del
  tipo `LandingCopy` para que no diverja.

**H-R7 · Un nombre por destino** · P1 · S · código
- **Qué:** tres textos para ir a `/dashboard`: "Probar el sandbox" (header y hero), "Crear un proyecto" (banner) y el
  link "Dashboard". Dos para docs: "Documentación técnica" y "Leer el inicio rápido" (este va a otra página, está
  bien). La regla de Penpot es "un nombre por destino en cada botón".
- **Propuesta:** "Crear un proyecto de prueba" / "Create a test project" en hero y banner; el header mantiene su CTA
  corto "Probar el sandbox" / "Try the sandbox" (ver P-2). "Documentación técnica" → "Leer los docs" / "Read the
  docs", como Shield.

**H-R8 · El banner final repite el eyebrow del hero** · P2 · S · código
- **Qué:** `landing.tsx:184` vuelve a poner "Lendara Ramp · Testnet de Stellar".
- **Propuesta:** "Para developers" / "For developers", que es el rol de ese bloque en todo Lendara.

**H-R9 · Pie de la transferencia del hero** · P2 · S · código
- **Qué:** `es.ts:37` "Pago real en Stellar testnet". "Real" junto a "testnet" confunde.
- **Propuesta:** "Depósito hecho desde la demo en Stellar testnet. Puedes comprobar el hash." / "A deposit made from
  the demo on Stellar testnet. You can check the hash."

**H-R10 · Colores sueltos en las escenas** · P2 · S · código
- **Qué:** `globals.css:70-92` usa `#F0D3DC`, `#D28CA3`, `#FFB36B`, `#7A1035` y `#20344D` a mano, aunque existe
  `--color-product-ramp-deep`. AGENTS.md §7: "No uses colores sueltos".
- **Propuesta:** tokens `--color-product-ramp-scene-mid` (`#F0D3DC`), `--color-product-ramp-scene-end` (`#D28CA3`),
  `--color-product-ramp-apricot` (`#FFB36B`) y usar `color-mix()` para las transparencias.

### 3.4 Docs de Ramp (`apps/web/src/components/docs`, `src/content/docs`)

**H-DC1 · El requisito que más bloquea aparece al final** · P0 · S · código
- **Qué:** la trustline al USDC de prueba es un aviso en el paso 5 del inicio rápido (`es.tsx:141`). Sin ella el
  depósito queda en `pending_trust`.
- **Por qué importa:** es la causa más probable de que un dev diga "no funciona".
- **Propuesta:** sección "Antes de empezar" / "Before you start" arriba del paso 1: "Necesitas una cuenta de testnet
  que acepte el USDC de prueba de Lendara (código `USDC`, emisor `GBVI…`). La forma más rápida: crea una wallet de
  prueba en la demo." con link a la demo.

**H-DC2 · Jerga en la primera frase** · P1 · S · código
- **Qué:** `es.tsx:23` "Una rampa fiat → USDC embebible sobre Stellar testnet".
- **Propuesta:** "Lleva moneda local a USDC dentro de tu app. Todo corre en Stellar testnet, sin dinero real." /
  "Bring local currency to USDC inside your app. Everything runs on Stellar testnet, with no real money."

**H-DC3 · Sin footer y con otro ancho** · P1 · S · código
- **Qué:** `docs-layout.tsx:40` usa `max-w-6xl` y el header usa `max-w-[1440px]`: el contenido no se alinea con el
  logo. No hay footer (H-X2).
- **Propuesta:** mismo ancho y márgenes que el header; footer corto.

**H-DC4 · Nombres de las clases del SDK** · P2 · S · ambos
- **Qué:** el servidor usa `LendaraRamp`, el navegador `Lendara` (`Lendara.open`).
- **Propuesta:** no cambiar la API publicada ahora; en las docs, decirlo una vez: "`@lendara/widget` exporta `Lendara`
  porque es el checkout de Lendara; `@lendara/ramp` exporta `LendaraRamp`". Ver P-6.

### 3.5 Dashboard (`apps/web/src/components/dashboard`, en inglés por decisión)

**H-DB1 · "Sign out" sin cuentas** · P1 · S · código
- **Qué:** `dashboard.tsx:63`. No hay cuentas: el botón solo olvida la clave en este navegador.
- **Propuesta:** "Forget this key" con la ayuda "Removes the key from this browser. Your project keeps working."

**H-DB2 · Estado vacío sin salida** · P1 · S · código
- **Qué:** `transactions.tsx:47` explica qué hacer pero no da links.
- **Propuesta:** "No transactions yet. Open the demo with your key, or follow the quickstart, and pay with a test
  card. It shows up here in a few seconds." con links "Open the demo ↗" y "Read the quickstart".

**H-DB3 · El inicio rápido se repite entero** · P2 · S · código
- **Qué:** `quickstart.tsx` copia las docs.
- **Propuesta:** dejar solo los tres comandos y un link "Full quickstart →"; sumar la línea de la trustline, que es lo
  que más falla.

**H-DB4 · Aviso de la clave con el color de acción** · P2 · S · código
- **Qué:** `key-reveal.tsx:17` usa `border-wine` (= `#C21852`) para una advertencia.
- **Propuesta:** el `Notice` con `tone="warn"` de `ui.tsx` (los estados usan sus tokens, nunca el color de marca).

**H-DB5 · Eyebrow distinto** · P2 · S · código
- **Qué:** `dashboard.tsx:83` "Project" en mayúsculas con tracking; los eyebrows de Lendara van en el acento, sin
  mayúsculas.
- **Propuesta:** `text-product-ramp`, tamaño base, sin `uppercase`.

### 3.6 Widget (`apps/web/src/components/widget`, `src/lib/i18n.ts`)

Público: la persona que paga. No sabe qué es un anchor ni una trustline.

**H-W1 · "Desde tu wallet" cuando lo abrió una app** · P0 · S · código
- **Qué:** `i18n.ts:194, 208, 209` (y en inglés 87, 101, 102) siempre mandan a la wallet.
- **Por qué importa:** la historia principal (AGENTS.md §10) es una app que integra el widget. Esa persona no tiene
  "una wallet desde la que iniciar".
- **Propuesta:** "Vuelve a la app donde empezaste e inicia el depósito de nuevo." / "Go back to the app where you
  started and start the deposit again."

**H-W2 · Jerga en "Tus datos"** · P1 · S · código
- **Qué:** `i18n.ts:132` "Un anchor debe saber quién compra".
- **Propuesta:** "Para comprar USDC necesitamos saber quién paga. En este entorno de pruebas puedes usar datos
  inventados: no se guardan." / "To buy USDC we need to know who is paying. In this test environment you can use
  made-up details: they are not stored."

**H-W3 · "Esperando trustline"** · P1 · S · código
- **Qué:** `i18n.ts:179-180`.
- **Propuesta:** píldora "Tu wallet aún no acepta USDC" / "Your wallet doesn't accept USDC yet"; aviso "Agrega el USDC
  de prueba de Lendara en tu wallet (código USDC). Cuando lo hagas, el envío sigue solo. Tienes una hora." / "Add
  Lendara's test USDC in your wallet (code USDC). Once you do, the transfer continues on its own. You have one hour."
  (La hora sale del worker, AGENTS.md §6.)

**H-W4 · Error repetido y paso que no corresponde** · P1 · S · código
- **Qué:** visto en el navegador: título "Algo salió mal" y mensaje "Algo salió mal. Inténtalo de nuevo."
  (`i18n.ts:207, 210`), y arriba "Paso 1 de 5 · Monto" aunque no hay paso (`deposit-widget.tsx:145-150`).
- **Propuesta:** mensaje "No pudimos conectar con Lendara. Revisa tu conexión e inténtalo de nuevo." / "We couldn't
  reach Lendara. Check your connection and try again."; en carga y error, ocultar la barra de pasos y el "Paso X de 5".

**H-W5 · "Protegido por Lendara"** · P1 · S · código
- **Qué:** `i18n.ts:115` (y `:8` "Secured by"). En un sandbox sin dinero real, "protegido" promete algo que no se puede
  verificar.
- **Propuesta:** "Procesado por Lendara en Stellar testnet. Entorno de pruebas: no se mueve dinero real." /
  "Processed by Lendara on Stellar testnet. Test environment: no real money moves."

**H-W6 · Foco de los campos** · P1 · S · código
- **Qué:** `ui.tsx:68` tiene `outline-none` y solo cambia el borde de `#51647A` a `#20344D` (diferencia muy baja). El
  anillo global de `globals.css` no llega a los inputs.
- **Por qué importa:** quien navega con teclado no ve en qué campo está (WCAG 2.4.7).
- **Propuesta:** `focus-visible:ring-2 ring-focus-ring ring-offset-2`, igual que el resto de controles. Llevarlo
  también a Shield `primitives.tsx`.

**H-W7 · Borde de las tarjetas de prueba** · P2 · S · código
- **Qué:** `card-step.tsx:56` usa `border-line` `#D9E2EC` (1,3:1 sobre blanco). Son botones.
- **Propuesta:** `border-border-control` (6,1:1), como los campos.

**H-W8 · Formato de montos** · P1 · S · código
- **Qué:** el widget usa `es-419` (`i18n.ts:111` → "25,000.50"), la landing `es-CR` ("25 000,00"), la demo `es-CR`,
  Penpot "25.000,00", las docs "1.000" y "0,50".
- **Por qué importa:** el mismo monto escrito de tres formas en un mismo recorrido parece un error.
- **Propuesta:** un solo formateador compartido para todos los productos. Ver P-3.

### 3.7 Demo (`apps/demo`)

**H-D1 · ~~La demo de Penpot no respeta "solo Demo"~~ (resuelto)** · Penpot
- **Qué:** en "Ramp · Demo / 1–4" y "Ramp · App / Widget en tu app" el logo de Lendara, "Ramp", "Sandbox", Docs y
  Dashboard ya están ocultos: la barra solo muestra "Demo", como el código. Las capas ocultas siguen en el archivo.
- **Pendiente menor:** falta el selector de idioma que sí tiene el código, y en el código el aviso va arriba del header.

**H-D2 · "En segundos"** · P1 · S · código
- **Qué:** `apps/demo/src/lib/i18n.ts:76` (y `:11`). El escenario demorado tarda 30 s y `pending_trust` puede esperar
  una hora.
- **Propuesta:** "Paga en tu moneda local y recibe USDC en tu wallet de Stellar." / "Pay in your local currency and
  receive USDC in your Stellar wallet."

**H-D3 · La demo usa la marca de Lendara completa** · P2 · M · código
- **Qué:** tokens, fuentes y botón `#C21852` de Lendara. Es la app de "otro".
- **Por qué importa:** si se ve igual que Lendara, el dev no distingue qué parte es su app y qué parte es el widget.
- **Propuesta:** ver P-4.

**H-D4 · Mensajes de error crudos** · P2 · S · código
- **Qué:** `store.tsx` muestra `err.message` de la API (en inglés) dentro de la UI en español.
- **Propuesta:** mensaje propio por idioma y el detalle técnico solo en "Eventos del widget".

### 3.8 Shield (clon de referencia, solo lectura)

**H-S1 · Sin lockup de producto ni menú** · P0 · M · código (repo de Shield)
- **Qué:** `site-header.tsx:27-30` dibuja "Lendara Shield" en una sola palabra y no tiene "Todos los productos".
  Penpot "Componentes · Lendara" → SiteHeader sí lo tiene.
- **Propuesta:** igual que H-X1/H-X3.

**H-S2 · Hero con demasiada jerga** · P1 · S · ambos
- **Qué:** `messages/es.ts` `landing.intro`: allow-list, ASP, llave de vista, Stellar Private Payments en un solo
  párrafo.
- **Por qué importa:** un PM de wallet no lo entiende a la primera.
- **Propuesta:** lead "Tus usuarios pagan en privado: el público no ve quién ni cuánto, y quien audita sí puede
  revisarlo." / "Your users pay privately: the public can't see who or how much, and an auditor can still review it."
  La explicación del protocolo baja a "05 Integración".

**H-S3 · Crimson y acción mezclados** · P2 · S · ambos
- **Qué:** el link activo usa `border-crimson` (Shield `site-header.tsx:40`) y el eyebrow `text-wine` (= color de
  acción). AGENTS.md dice "crimson solo en el isotipo", pero el DS dice que el acento de Shield es crimson.
- **Propuesta:** token `--color-product-shield` (`#C21852`, o `#E22366` en marcas gruesas) y usarlo como Ramp usa
  `product-ramp`. Aclarar AGENTS.md: "crimson solo en el isotipo, salvo como acento de Shield".

### 3.9 Tokenización (Penpot "Web / Tokenización / 1440")

**H-T1 · Página honesta y corta: mantener** · P2 · S · Penpot
- **Qué:** hero "Próximamente", prototipo y contacto. Cumple "nada de promesas".
- **Propuesta:** solo cambiar el header (H-X1) y, cuando exista una URL, que el menú de productos la abra en lugar de
  mostrar "Próximamente" sin link.

### 3.10 Plantillas de redes (Penpot "Redes / Plantillas de feed")

**H-RS1 · Pie de cada plantilla con forma distinta** · P2 · S · Penpot
- **Qué:** "Entorno de pruebas: no se mueve dinero real." (Ramp), "Solo testnet · Stellar Private Payments" (Shield),
  "Próximamente · Construido en Stellar" (Tokenización). Ramp usa "Moneda local a dólares digitales…".
- **Propuesta:** patrón `<estado> · <red>`: "Sandbox · Stellar testnet", "Testnet · Stellar Private Payments",
  "Próximamente · Stellar". Frase de producto de H-X4.

### 3.11 Accesibilidad (todas las piezas)

**H-A1 · Idioma de la página** · P1 · S · código
- **Qué:** `apps/web/src/app/layout.tsx:16` pone `lang="en"`; `/es` solo marca un `div`. Verificado en el navegador:
  `document.documentElement.lang` = "en" en `/es` y `/docs/es`. La demo fija `lang="es"` y lo cambia con JS.
- **Propuesta:** como Shield (`[lang]/layout.tsx:42`): `<html lang>` en el layout de cada idioma.

**H-A2 · Objetivos táctiles chicos** · P2 · S · código
- **Qué:** medidos a 390 px: selector de idioma 32 px, links del footer 20 px, hash del hero 18 px; en la demo
  "Copiar" 28 px y "Abrir el dashboard" 17 px; `CopyButton` del dashboard 32 px (`shell.tsx:34`).
- **Propuesta:** mínimo 44 px de área (padding, no tamaño de letra).

**H-A3 · 404 genérico en inglés** · P1 · S · código
- **Qué:** `/nope` muestra "404 · This page could not be found." sin header. Shield tiene `global-not-found.tsx`.
- **Propuesta:** 404 con header de producto: "Esta página no existe o cambió de lugar." + "Ir al inicio" (copy de
  Shield).

**H-A4 · Contraste: está bien** · info
- Vino sobre blanco 7,4:1; vino sobre durazno 6,3:1; tinta 2 sobre blanco 6,1:1; blanco sobre `#C21852` 5,9:1;
  tinta 2 sobre `#F0D3DC` 4,4:1 (solo usar en texto de 18 px o más). Damasco y durazno no sirven como texto (1,8:1).

**H-A5 · Sin scroll horizontal a 390 px** · info
- Landing, docs y dashboard: `scrollWidth` = 390. Las tablas de docs hacen scroll dentro de su caja.

### 3.12 Penpot como fuente de verdad

**H-P1 · Dashboard de Penpot en español** · P1 · S · Penpot
- **Qué:** "Ramp · App / Dashboard · Empezar / Tu clave / Pagos" dicen "Empieza a probar…", "Clave de la API",
  "Pagos", "Cerrar sesión", "Abrir el panel". AGENTS.md §7: el dashboard está en inglés.
- **Propuesta:** pasar los tres boards al inglés del código y aplicar H-DB1.

**H-P2 · Inter Tight en Penpot, Inter en código** · P2 · S · ambos
- **Qué:** Penpot no tiene Inter (solo Inter Tight) y todos los textos de lectura usan Inter Tight. El código usa
  Inter.
- **Propuesta:** subir Inter como fuente del equipo en Penpot, o dejar escrito en el DS que Inter Tight es el
  sustituto en Penpot.

**H-P3 · Componentes superpuestos en "DS · Componentes"** · P2 · S · Penpot
- **Qué:** "Navegación / Barra de producto" (x 0, y 2779) y "Navegación / Menú de productos" (x 0, y 2780) están uno
  encima del otro.
- **Propuesta:** mover el menú debajo de la barra.

**H-P4 · "Vino medio" significa dos colores** · P2 · S · Penpot
- **Qué:** la librería tiene "Lendara Ramp/Vino medio" = `#B4184D`; las notas y el código usan "vino medio" =
  `#D28CA3`. Quedan además "Remote / Neutral" y sets "Legacy ·" de tokens.
- **Propuesta:** renombrar `#D28CA3` como "Ramp/Escena final" y `#B4184D` según su uso real (o borrarlo si no se
  usa); archivar los sets Legacy.

---

## 4. Plan de implementación

Cada fase es un PR (AGENTS.md §5.1: un PR por funcionalidad, commits por capa). Penpot se actualiza antes que el
código en las fases 1 y 2, porque es la fuente de verdad.

### Fase 0 · Decisiones (sin PR)
Responder las preguntas abiertas P-1 a P-6. Sin P-1 y P-2 no se puede cerrar la fase 1.
**Estado (2026-12-04):** P-1 y P-2 decididas (ver sección 5). Quedan P-3 a P-6.

### Fase 1 · Esqueleto común (`feat/web-brand-shell`) · P0
- **Penpot:** un componente de header con dos variantes (Lendara y producto), un solo menú de productos, footer
  completo y corto (H-X1, H-X2, H-X5, H-P3). Aplicar a Web / Shield y Web / Tokenización.
- **Commit `feat(web)`:** menú de productos visible en móvil; badge de red; footer en landing, docs y dashboard; ancho
  de docs; `<html lang>` por idioma; títulos `· Lendara Ramp`; 404 propio (H-X3, H-X6, H-X7, H-DC3, H-A1, H-A3).
- **Commit `docs(repo)`:** AGENTS.md §7 con la regla del header y del badge.
- **Aceptación:** a 390 px y a 1440 px, landing, docs y dashboard tienen el mismo header y un footer; "Todos los
  productos" abre a 390 px; `document.documentElement.lang` es "es" en `/es`; `/nope` muestra el 404 con header;
  `make lint-js typecheck test-js build-js` en verde.
- **Shield (su repo):** mismo cambio de header y menú (H-S1). PR aparte.
- **Estado (2026-12-04):** código de Ramp hecho en la rama `feat/web-brand-ramp` (junto con la marca de Ramp) y verificado (lint, typecheck, tests, build;
  390, 768, 1100, 1280 y 1440 px sin scroll horizontal).
- **Estado de Penpot (2026-12-05):** hecho.
  - **Header** es un componente con variantes, `Tipo = Lendara | Producto` (principal en "Shield · Escritorio" →
    "Componentes · Lendara"). Web / Home A usa Lendara; Web / Shield, Web / Tokenización, Web / Ramp y las pantallas
    de dashboard y docs de Ramp usan Producto. Tokenización muestra "Próximamente" en lugar de "Testnet", porque
    todavía no corre en ninguna red.
  - **Footer** es un componente con variantes, `Tipo = Lendara | Producto` (principal en "Lendara · Escritorio" →
    "Kit · Header y footer"). La variante Producto es igual a `site-footer.tsx`; está en la landing, docs y dashboard
    de Ramp.
  - **Menú de productos:** el de "DS · Componentes" es el único; "ProductMenu" y "Barra de producto" quedaron en la
    carpeta "Obsoleto" (sin instancias, con una nota). La copia suelta de "Ramp · Escritorio" ahora es una instancia.
    En "DS · Componentes" ya no se superponen (H-P3).
  - Los badges "Sandbox" de las pantallas de Ramp y del widget dicen "Testnet".
- **Falta:** el PR de Shield (H-S1).

### Fase 2 · Nombres y voz (`feat/web-copy-voice`) · P0/P1
- **Penpot:** frase única por producto en ProductTile, menú, home, redes (H-X4, H-RS1, H-H2, H-H4).
- **Commit `feat(web)`:** H-R3, H-R4, H-R7, H-R8, H-R9, H-DC2, H-W1, H-W2, H-W3, H-W4, H-W5.
- **Commit `feat(demo)`:** H-D2, H-D4.
- **Aceptación:** `grep -rn "plata\|desde tu wallet\|Protegido por\|como evento\|en segundos" apps/` no devuelve
  nada; cada producto aparece con la misma frase en el menú, la home y las redes; los textos es/en dicen lo mismo.
- **Estado (2026-12-05):** hecho en el código (rama `feat/web-copy-voice`, sobre `feat/web-brand-ramp`) y en Penpot.
  - Código: todos los hallazgos de la fase. El pie del widget dice "Procesado por Lendara en Stellar testnet.
    Entorno de pruebas: no se mueve dinero real." En la demo, el error de la API va a "Eventos del widget"
    (`onError · …`) y la persona ve un mensaje en su idioma. El grep de aceptación no devuelve nada.
  - Se dejó "En segundos llegan los USDC" en el inicio rápido de las docs: habla de la tarjeta 4242 (aprobado),
    que sí tarda segundos.
  - Penpot: frases de H-X4 en el menú, la home y las redes; pies de redes con `<estado> · <red>` (H-RS1); "en
    Latinoamérica" (H-H2); "Dashboard con el estado de cada pago" (H-H4); landing, widget y demo de Ramp con el
    mismo copy que el código. Los ejemplos "Antes" de la guía no se tocaron (son el antes a propósito). Shield es de
    su repo y no se tocó.

### Fase 3 · Composición de la landing de Ramp (`feat/web-landing-scenarios`) · P0/P1
- **Penpot:** Web / Ramp / 1440 con el orden nuevo y la sección de tarjetas de prueba (H-R1, H-R2).
- **Commit `feat(web)`:** nueva sección, nuevo orden, píldoras con el tono correcto, link a la demo, limpiar
  `LandingCopy` (H-R1, H-R2, H-R5, H-R6).
- **Aceptación:** la landing tiene una sección que Shield no tiene; ninguna sección repite la de otra página; prueba
  en el navegador a 1440 y 390 px.
- **Estado (2026-12-05):** hecho en el código (rama `feat/web-landing-scenarios`, sobre `feat/web-copy-voice`) y en Penpot (Web / Ramp / 1440; la copia de "Ramp ·
  Escritorio" se sincroniza sola).
  - Orden nuevo: hero → Cómo funciona (cada paso dice quién lo hace) → Qué vas a integrar → Prueba cada resultado
    (las cuatro tarjetas con su número, el resultado y la píldora del widget) → Lo que recibe tu app (con todos los
    estados) → Estado actual → cierre.
  - "Pendiente" pasa a gris como "Procesando"; el amarillo queda solo para "Vencida", que se sumó.
  - El hero suma "Ver la demo ↗". Se quitaron del tipo `LandingCopy` los textos que no se usaban.
  - Probado en el navegador a 390, 768 y 1440 px: sin scroll horizontal y los números de tarjeta entran completos.
  - En "Ramp · Escritorio" las filas de demo y widget bajaron 526 px porque la landing creció; no hay boards
    superpuestos.

### Fase 4 · Docs y dashboard que no bloquean (`feat/web-docs-onboarding`) · P0/P1
- **Commit `docs(web)`** o `feat(web)`: "Antes de empezar" en el inicio rápido (H-DC1); nota sobre `Lendara` y
  `LendaraRamp` (H-DC4).
- **Commit `feat(web)`:** dashboard: "Forget this key", estado vacío con links, inicio rápido corto, aviso con tono
  `warn`, eyebrow (H-DB1 a H-DB5).
- **Penpot:** dashboard en inglés (H-P1).
- **Aceptación:** una persona nueva llega de la landing al primer depósito sin salir a buscar la trustline.

### Fase 5 · Accesibilidad y formato (`fix/web-a11y-format`) · P1/P2
- **Commit `fix(web)`:** foco visible en campos (H-W6), borde de tarjetas de prueba (H-W7), objetivos de 44 px (H-A2),
  formateador único de montos (H-W8).
- **Commit `fix(demo)`:** mismo formateador y objetivos de 44 px.
- **Aceptación:** recorrer widget y dashboard solo con teclado y ver siempre el foco; el mismo monto se escribe igual
  en landing, widget, demo, dashboard y Penpot.
- **Estado (2026-12-05):** hecho en la rama `fix/web-a11y-format`. Montos con `formatAmount` y `es-AR`
  ("25.000,50") en landing, widget, dashboard y demo; anillo de foco en los campos (probado con Tab en la demo);
  tarjetas de prueba con borde de control; áreas de toque de 44 px con `.hit-target` (idioma, hash del hero,
  "Copiar" de dashboard y demo, link al dashboard en la demo). Además, la demo se ensanchaba a 517 px en móvil por
  el panel de código: ahora mide 390 px y el código se desplaza dentro de su caja.

### Fase 6 · Pulido de marca (`refactor/web-brand-tokens`) · P2
- Tokens de escena (H-R10); `--color-product-shield` (H-S3); Penpot: fuente Inter, librería de colores (H-P2, H-P4);
  home: unir secciones repetidas (H-H1, H-H3); demo según P-4 (H-D3).

---

## 5. Preguntas abiertas

**P-1 · ¿Las landings de producto usan el header de Lendara o el de producto?** · ✅ Decidido el 2026-12-04: header
de producto.
Recomendación: **header de producto** en todo lo que es de un producto (landing, docs, app), con "Todos los productos"
como puerta a la home y a los demás. El header de Lendara queda solo para la home. Así quien entra a Ramp desde la
home ve que cambió de producto (acento, links) pero no de lugar (mismo lockup, mismo menú).

**P-2 · ¿"Sandbox" o "Testnet" en el badge del header?** · ✅ Decidido el 2026-12-04: "Testnet".
Recomendación: **"Testnet"** en el badge de todos los productos (es la red y es cierto para los tres). "Sandbox"
sigue en el texto de Ramp y en el CTA "Probar el sandbox". Si el equipo prefiere "Sandbox", que Shield también lo use.

**P-3 · ¿Qué formato de montos usamos en español?** · ✅ Decidido el 2026-12-05: `25.000,50`.
Recomendación: punto de miles y coma decimal (`25.000,50`), como ya está en Penpot y en las docs, en todos los
productos, con un único helper. Lo entienden igual en Costa Rica, Argentina y Chile; el espacio de `es-CR` se ve raro en
números grandes y la coma de miles de `es-419` se confunde con decimales.

**P-4 · ¿La demo debe verse como Lendara?**
Recomendación: dejarla con las fuentes y controles actuales (es rápido y está bien hecha), pero cambiar el color de
acción de la demo a tinta `#20344D`, para que el único rosa de la pantalla sea el widget de Lendara. Así el dev ve
dónde termina su app y dónde empieza Lendara.

**P-5 · ¿Correo de contacto?**
Recomendación: usar un correo del dominio de Lendara en cuanto exista y, mientras tanto, mostrar "Hablar con el
equipo" con un formulario o link de agenda en lugar del correo de Gmail a la vista.

**P-6 · ¿Renombrar `Lendara.open` a `LendaraWidget.open`?**
Recomendación: **no por ahora**; ya está publicado en npm y rompería integraciones. Explicarlo en las docs (H-DC4) y,
si se hace, exportar ambos nombres en una versión menor.
