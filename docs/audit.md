# Auditoría de gema DS

Fecha: 5 de diciembre de 2026 · Revisado sobre `main` (commit `a6d2dfa`).

Alcance: los cuatro componentes de `src/components/` (`Button`, `Input`, `Card`, `Badge`). La sección 5 revisa además la pantalla `src/screens/antes.tsx`. Las historias de Storybook, la página Tailwind y el favicon quedan fuera, salvo cuando se mencionan expresamente.

Resumen:

- Hay **4 componentes**, todos sin tokens propios: cada color, espaciado y radio es una clase de Tailwind escrita a mano dentro del componente.
- **No hay valores hex, `px` ni valores arbitrarios de Tailwind** (`[...]`) en los componentes. Lo "escrito a mano" son colores de la paleta de Tailwind y números para el tamaño y el grosor de los iconos.
- Se usan **6 familias de color**: `teal`, `gray`, `red`, `sky`, `green` y `amber`, además de `white`.
- Hay **varias inconsistencias de nombres** entre componentes (`variant` frente a `tone`, `outline` frente a `secondary`, `danger` con dos significados) que llevarían a error a una persona o a un agente.

---

## 1. Inventario de componentes

| Componente | Archivo | Variantes | Tamaños | Estados | Por defecto |
|---|---|---|---|---|---|
| **Button** | `src/components/Button.tsx` | `variant`: `primary` · `secondary` · `ghost` · `danger` | `size`: `sm` · `md` · `lg` | `loading` · `disabled` · solo icono (sin texto) · `fullWidth` | `variant="primary"`, `size="md"`, `iconPosition="start"`, `type="button"` |
| **Input** | `src/components/Input.tsx` | — (no tiene `variant`) | `size`: `sm` · `md` · `lg` | con `error` · con `hint` · `required` · `disabled` · con `icon` | `size="md"` |
| **Card** | `src/components/Card.tsx` | `variant`: `outline` · `elevated` | — (no tiene `size`) | con o sin cabecera · con `actions` · con `footer` · con `icon` | `variant="outline"`, `headingLevel={3}` |
| **Badge** | `src/components/Badge.tsx` | `tone`: `neutral` · `info` · `success` · `warning` · `danger` | `size`: `sm` · `md` | con `icon` | `tone="neutral"`, `size="md"` |

### Props por componente

| Componente | Props propias | Además acepta |
|---|---|---|
| **Button** | `variant`, `size`, `icon`, `iconPosition` (`start` · `end`), `loading`, `fullWidth` | Todas las de `<button>` (`disabled`, `onClick`, `aria-label`…) |
| **Input** | `label` (**obligatoria**), `hint`, `error`, `icon`, `size` | Todas las de `<input>`, salvo el `size` nativo, que se sustituye |
| **Card** | `title`, `headingLevel` (`2` · `3` · `4`), `description`, `icon`, `actions`, `footer`, `variant`, `children` | Todas las de un elemento HTML, salvo el `title` nativo, que se sustituye |
| **Badge** | `tone`, `size`, `icon` | Todas las de `<span>` |

### Medidas de cada tamaño

| Tamaño | Button (alto · relleno lateral · texto · icono) | Input (alto · texto) | Badge (relleno · texto · icono) |
|---|---|---|---|
| `sm` | 32 px · 12 px · `text-sm` · 16 px | 32 px · `text-sm` | 8 × 2 px · `text-xs` · 12 px |
| `md` | 40 px · 16 px · `text-sm` · 18 px | 40 px · `text-sm` | 10 × 4 px · `text-sm` · 14 px |
| `lg` | 48 px · 20 px · `text-base` · 20 px | 48 px · `text-base` | — |

Button e Input comparten alturas (32, 40 y 48 px), así que se alinean en la misma fila. Badge no tiene `lg` y Card no tiene tamaños.

---

## 2. Colores, espaciados y radios de Tailwind que usa cada componente

### Button

| Tipo | Valores |
|---|---|
| **Colores** | `primary`: `teal-700` (fondo y anillo de foco), `teal-800` (hover), `teal-900` (pulsado), `white` (texto) · `secondary`: `white` (fondo), `gray-300` (borde), `gray-900` (texto), `gray-50` (hover), `gray-100` (pulsado), `teal-700` (foco) · `ghost`: `transparent`, `teal-800` (texto), `teal-50` (hover), `teal-100` (pulsado), `teal-700` (foco) · `danger`: `red-700` (fondo y foco), `red-800` (hover), `red-900` (pulsado), `white` (texto) · **desactivado**: `gray-200` (fondo), `gray-500` (texto) |
| **Espaciados** | Alto: `h-8`, `h-10`, `h-12` · Relleno lateral: `px-3`, `px-4`, `px-5` (`px-0` si solo hay icono) · Separación icono-texto: `gap-1.5`, `gap-2` · Foco: `outline-2`, `outline-offset-2` |
| **Radios** | `rounded-full` |
| **Texto** | `text-sm`, `text-base`, `font-medium` |

### Input

| Tipo | Valores |
|---|---|
| **Colores** | Campo: `white` (fondo), `gray-300` (borde), `gray-900` (texto), `gray-500` (placeholder e icono) · Foco: `teal-700` (borde y anillo) · Error: `red-600` (borde y anillo), `red-700` (mensaje y asterisco de obligatorio) · Desactivado: `gray-100` (fondo), `gray-500` (texto) · Etiqueta: `gray-900` · Ayuda: `gray-600` |
| **Espaciados** | Alto: `h-8`, `h-10`, `h-12` · Relleno: `px-4` (`pl-11` con icono) · Icono: `left-4` · Separación entre etiqueta, campo y mensajes: `gap-1.5` · Mensaje de error: `gap-1` · Asterisco: `ml-0.5` · Foco: `outline-2`, `outline-offset-0` |
| **Radios** | `rounded-full` |
| **Texto** | `text-sm`, `text-base`, `font-medium` (etiqueta) |

### Card

| Tipo | Valores |
|---|---|
| **Colores** | Fondo: `white` · `outline`: `gray-200` (borde) · `elevated`: sombra `shadow-md` y anillo `gray-900/5` · Icono: `teal-50` (fondo del cuadrado), `teal-700` (icono) · Título: `gray-900` · Descripción: `gray-600` · Contenido: `gray-700` · Línea del pie: `gray-200` |
| **Espaciados** | Cabecera: `p-5 pb-0`, `gap-3` · Contenido: `p-5` · Pie: `px-5 py-3` · Cuadrado del icono: `size-10` · Descripción: `mt-0.5` |
| **Radios** | Tarjeta: `rounded-xl` · Cuadrado del icono: `rounded-lg` |
| **Texto** | Título: `text-base font-semibold` · Descripción y contenido: `text-sm` |

### Badge

| Tipo | Valores |
|---|---|
| **Colores** | `neutral`: `gray-100` / `gray-800` / `gray-300` · `info`: `sky-50` / `sky-800` / `sky-200` · `success`: `green-50` / `green-800` / `green-200` · `warning`: `amber-50` / `amber-800` / `amber-200` · `danger`: `red-50` / `red-800` / `red-200` (en cada uno: fondo / texto / borde interior) |
| **Espaciados** | `sm`: `px-2 py-0.5 gap-1` · `md`: `px-2.5 py-1 gap-1.5` · Borde: `ring-1 ring-inset` |
| **Radios** | `rounded-full` |
| **Texto** | `text-xs`, `text-sm`, `font-medium` |

### Vista de conjunto

| | Button | Input | Card | Badge |
|---|---|---|---|---|
| **teal** | 50, 100, 700, 800, 900 | 700 | 50, 700 | — |
| **gray** | 50, 100, 200, 300, 500, 900 | 100, 300, 500, 600, 900 | 200, 600, 700, 900 | 100, 300, 800 |
| **red** | 700, 800, 900 | 600, 700 | — | 50, 200, 800 |
| **sky / green / amber** | — | — | — | 50, 200, 800 |
| **Radio exterior** | `rounded-full` | `rounded-full` | `rounded-xl` | `rounded-full` |

Hallazgos:

- **Hay tres rojos distintos para "error" o "peligro":** `red-600` (borde del Input con error), `red-700` (texto del error del Input y Button `danger`) y `red-800` (texto del Badge `danger`).
- **Hay dos grises distintos para "desactivado":** `gray-200` en Button y `gray-100` en Input.
- **Card es el único componente que no usa `rounded-full`.** Su cuadrado de icono usa además un tercer radio, `rounded-lg`.
- **El color principal (`teal-700`) aparece en tres componentes** sin un nombre común: si se cambia, hay que tocar cada archivo.

---

## 3. Valores escritos a mano dentro de los componentes

**No hay valores hex** (`#…`), **ni unidades `px`**, **ni valores arbitrarios de Tailwind** (`[…]`) en ningún componente. Lo único escrito a mano son:

### 3.1 Colores de Tailwind

| Archivo | Línea | Valor |
|---|---|---|
| `src/components/Button.tsx` | 25 | `bg-teal-700` `text-white` `hover:bg-teal-800` `active:bg-teal-900` `focus-visible:outline-teal-700` |
| `src/components/Button.tsx` | 27 | `border-gray-300` `bg-white` `text-gray-900` `hover:bg-gray-50` `active:bg-gray-100` `focus-visible:outline-teal-700` |
| `src/components/Button.tsx` | 29 | `bg-transparent` `text-teal-800` `hover:bg-teal-50` `active:bg-teal-100` `focus-visible:outline-teal-700` |
| `src/components/Button.tsx` | 31 | `bg-red-700` `text-white` `hover:bg-red-800` `active:bg-red-900` `focus-visible:outline-red-700` |
| `src/components/Button.tsx` | 36 | `bg-gray-200` `text-gray-500` |
| `src/components/Input.tsx` | 47 | `text-gray-900` |
| `src/components/Input.tsx` | 50 | `text-red-700` |
| `src/components/Input.tsx` | 62 | `text-gray-500` |
| `src/components/Input.tsx` | 72 | `bg-white` `text-gray-900` `placeholder:text-gray-500` |
| `src/components/Input.tsx` | 74 | `disabled:bg-gray-100` `disabled:text-gray-500` |
| `src/components/Input.tsx` | 76 | `border-red-600` `focus:outline-red-600` |
| `src/components/Input.tsx` | 77 | `border-gray-300` `focus:border-teal-700` `focus:outline-teal-700` |
| `src/components/Input.tsx` | 86 | `text-red-700` |
| `src/components/Input.tsx` | 92 | `text-gray-600` |
| `src/components/Card.tsx` | 25 | `border-gray-200` |
| `src/components/Card.tsx` | 26 | `ring-gray-900/5` (gris con un 5 % de opacidad) |
| `src/components/Card.tsx` | 47 | `bg-white` |
| `src/components/Card.tsx` | 56 | `bg-teal-50` `text-teal-700` |
| `src/components/Card.tsx` | 62 | `text-gray-900` |
| `src/components/Card.tsx` | 67 | `text-gray-600` |
| `src/components/Card.tsx` | 74 | `text-gray-700` |
| `src/components/Card.tsx` | 77 | `border-gray-200` |
| `src/components/Badge.tsx` | 18 | `bg-gray-100` `text-gray-800` `ring-gray-300` |
| `src/components/Badge.tsx` | 19 | `bg-sky-50` `text-sky-800` `ring-sky-200` |
| `src/components/Badge.tsx` | 20 | `bg-green-50` `text-green-800` `ring-green-200` |
| `src/components/Badge.tsx` | 21 | `bg-amber-50` `text-amber-800` `ring-amber-200` |
| `src/components/Badge.tsx` | 22 | `bg-red-50` `text-red-800` `ring-red-200` |

### 3.2 Números sueltos (tamaño y grosor de los iconos)

Estos números no pasan por Tailwind: son píxeles y grosores que se dan directamente a los iconos de Tabler.

| Archivo | Línea | Valor | Qué es |
|---|---|---|---|
| `src/components/Button.tsx` | 44 | `16`, `18`, `20` | Tamaño del icono en `sm`, `md` y `lg` (px) |
| `src/components/Button.tsx` | 63 | `stroke={1.75}` | Grosor del trazo del icono |
| `src/components/Input.tsx` | 59 | `size={18}` | Tamaño del icono del campo (px); no cambia con el tamaño del Input |
| `src/components/Input.tsx` | 60 | `stroke={1.75}` | Grosor del trazo |
| `src/components/Input.tsx` | 87 | `size={16}` · `stroke={1.75}` | Icono del mensaje de error |
| `src/components/Card.tsx` | 57 | `size={22}` · `stroke={1.75}` | Icono de la cabecera |
| `src/components/Badge.tsx` | 49 | `12` / `14` · `stroke={2}` | Tamaño del icono en `sm` / `md` (px) y grosor del trazo |

Hallazgos:

- **El icono de Input siempre mide 18 px**, aunque el campo sea `sm` (32 px de alto) o `lg` (48 px). En Button sí cambia con el tamaño.
- **Badge usa un trazo de 2** y el resto de componentes, 1,75.

### 3.3 Fuera de los componentes (para tenerlo en cuenta)

- `public/favicon.svg`, líneas 2 y 3: hay dos colores hex, `#0f9d8a` y `#0b7a6b`. No coinciden exactamente con `teal-700`, el color principal de los componentes.

---

## 4. Nombres de props y variantes que un agente no adivinaría

Son nombres o comportamientos que una persona o un agente no deduciría sin leer el código. Lo esperable sería lo que suele hacerse en otras librerías o lo que hacen los otros componentes de gema DS.

| # | Componente | Lo que hay | Lo que se esperaría | Por qué confunde |
|---|---|---|---|---|
| 1 | **Badge** | `tone` | `variant` | Button y Card llaman `variant` al estilo; Badge, no. Un agente escribiría `<Badge variant="success">` y no funcionaría. |
| 2 | **Badge y Button** | `danger` en los dos | Un nombre distinto en cada uno | En Button significa "esta acción borra algo"; en Badge, "este dato es preocupante". Mismo nombre, significado distinto. |
| 3 | **Card** | `variant="outline"` | `outlined` o `bordered` | En Button, el botón con borde se llama `secondary`, no `outline`. No hay un nombre común para "con borde". |
| 4 | **Card** | `variant="elevated"` | `shadow` o `raised` | Es un nombre aceptable, pero no se usa en ningún otro componente. |
| 5 | **Todos** | `icon={IconPlus}` (el componente) | `icon={<IconPlus />}` (el elemento) | Hay que pasar el icono **sin** los signos `< />`. Si se pasan, falla. Lo habitual en muchas librerías es lo contrario. |
| 6 | **Button** | `iconPosition`: `start` · `end` | `left` · `right` | Correcto pensando en idiomas que se leen de derecha a izquierda, pero no es lo primero que se prueba. |
| 7 | **Button** | Botón solo icono = sin `children` y con `aria-label` | Una prop `iconOnly` | El modo solo icono se activa al no poner texto. Nada obliga a poner `aria-label`: si se olvida, el botón queda mudo para los lectores de pantalla. |
| 8 | **Button** | `loading` | `isLoading` | Es una convención frecuente; aquí se usa sin el `is`. |
| 9 | **Button** | `fullWidth` | `block` o `width="full"` | Nombre válido, pero hay varias convenciones posibles. |
| 10 | **Input** | `className` va al **contenedor**, no al campo | `className` en el `<input>` | `<Input className="…">` cambia la caja que envuelve etiqueta, campo y mensajes, no el campo en sí. |
| 11 | **Input** | `label` es **obligatoria** | Opcional, con `placeholder` como alternativa | No se puede crear un Input sin etiqueta visible. Es una decisión de accesibilidad, pero un agente lo omitiría y TypeScript daría error. |
| 12 | **Input** | `hint` | `helperText` o `description` | Cada librería lo llama de una forma; `hint` no es la más común. |
| 13 | **Input** | `error` es un **texto** | `error` como sí/no (`error={true}`) | Para marcar el campo como erróneo hay que escribir el mensaje; no basta con `error`. |
| 14 | **Input** | `size` es `sm` · `md` · `lg` | El `size` nativo de HTML (un número de caracteres) | Sustituye a la prop de HTML del mismo nombre. `size={20}` no funciona. |
| 15 | **Card** | `headingLevel={2 \| 3 \| 4}` (número) | `as="h3"` o `headingAs` | Controla qué etiqueta de título se usa. Es un número, no el nombre de la etiqueta. |
| 16 | **Card** | `actions` = esquina **superior** derecha | Botones al pie | Por el nombre parece la zona de botones de abajo, que en realidad es `footer`. |
| 17 | **Card** | `title` y `description` solo aceptan texto | Cualquier contenido | No se puede poner, por ejemplo, un enlace o un icono dentro del título. Además, `title` sustituye al atributo `title` de HTML (el texto que aparece al dejar el ratón encima). |
| 18 | **Badge** | No tiene tamaño `lg` | `sm` · `md` · `lg` como Button e Input | `<Badge size="lg">` daría error. |
| 19 | **Todos** | Se importan por separado: `import { Button } from './components/Button'` | `import { Button } from './components'` | No hay un archivo índice que los reúna, y no tienen exportación por defecto. |
| 20 | **Storybook** | Las historias se agrupan bajo `Componentes/…` (en español) | `Components/…` | Los nombres de las variantes y las historias están en inglés, pero el grupo del menú sigue en español. |

---

## 5. Prueba sin reglas

Fecha: 5 de diciembre de 2026 · Revisado sobre `main` (commit `b795eb8`).

**Qué se probó:** se pidió una pantalla de asistente de IA, con historial, estado vacío y campo para escribir, "usando los componentes del proyecto". No había ninguna regla sobre cómo hacerlo: ni tokens, ni guía de uso, ni convenciones de nombres. El resultado es `src/screens/antes.tsx`.

**Para qué sirve esta sección:** para ver qué hace alguien (o un agente) cuando el design system no le dice nada. Cada problema de abajo es una regla que falta.

Resumen:

- **Casi 50 valores de Tailwind escritos a mano** en una sola pantalla: 7 colores distintos, 2 tamaños de icono en píxeles y el **primer valor arbitrario** del proyecto (`max-w-[85%]`).
- **7 piezas copiadas en lugar de usadas.** Se repite a mano el aspecto de Card, Button e Input con pequeñas diferencias (otro tamaño, otro radio, otro relleno). Además, hay 2 componentes usados para algo que no es lo suyo.
- **6 nombres que no siguen los de los componentes:** `waiting` en lugar de `loading`, la mezcla de español e inglés…

### 5.1 Valores escritos a mano

Todos están en `src/screens/antes.tsx`.

| Línea | Valor | Qué es | Hallazgo |
|---|---|---|---|
| 97 | `max-w-3xl` | Ancho máximo de la pantalla | No hay un ancho de página común. TailwindPage usa `max-w-6xl`. |
| 99 | `border-gray-200` `gap-3` `px-4` `py-3` | Cabecera | Es el mismo gris de borde que Card (`Card.tsx` L25 y L77), pero escrito otra vez. |
| 102 | `text-lg` `font-semibold` | Título "Asistente" (`h1`) | No hay tamaños de título definidos. Card usa `text-base` para su título (`Card.tsx` L62). |
| 107 | `text-sm` `text-gray-600` | Subtítulo y aviso médico | Copia el estilo de la descripción de Card (`Card.tsx` L67). |
| 125 | `px-4` `py-6` | Zona de la conversación | |
| 128 | `gap-6` | Separación en el estado vacío | |
| 129 | `size-14` `rounded-full` `bg-teal-50` `text-teal-700` | Círculo del icono del estado vacío | Ver copia 2 en 5.2. |
| 130 | `size={28}` `stroke={1.75}` | Icono del estado vacío | Tamaño de icono nuevo. Los componentes usan 12, 14, 16, 18, 20 y 22 px, y aquí aparece 28. |
| 133 | `text-lg` `font-semibold` | Título del estado vacío (`h2`) | Mismo tamaño que el `h1` de la línea 102: dos niveles de título con el mismo aspecto. |
| 134 | `max-w-sm` `text-sm` `text-gray-600` | Texto del estado vacío | |
| 138 | `gap-2` | Separación entre sugerencias | |
| 147 | `gap-4` | Separación entre mensajes | |
| 150 | `max-w-[85%]` | Ancho máximo de un mensaje del asistente | **Primer valor arbitrario (`[…]`) del proyecto.** La auditoría de los componentes (sección 3) no encontró ninguno. |
| 152 | `text-gray-900` | Texto del mensaje dentro de Card | **Pisa el color de Card**, que pone el contenido en `gray-700` (`Card.tsx` L74). |
| 153 | `mt-2` `text-xs` `text-gray-500` | Línea "Asistente · 09:30" | Usa `gray-500` para texto secundario, mientras que los componentes usan `gray-600` para descripciones y ayudas (`Card.tsx` L67, `Input.tsx` L92). |
| 157 | `max-w-[85%]` | Ancho máximo de un mensaje de la persona | El mismo valor arbitrario de la línea 150, repetido. |
| 158 | `rounded-xl` `bg-teal-700` `px-4` `py-3` `text-sm` `text-white` | Burbuja del mensaje de la persona | Ver copia 1 en 5.2. |
| 161 | `mt-1` `text-right` `text-xs` `text-gray-500` | Línea "Tú · 09:31" | Su margen (`mt-1`) no coincide con el de la línea del asistente (`mt-2`, L153). |
| 176 | `border-t` `border-gray-200` `px-4` `py-3` | Zona del campo para escribir | Ver copia 4 en 5.2. |
| 194 | `mt-2` `gap-1` `text-xs` `text-gray-500` | Aviso "Si es una urgencia, llama al 112" | Ver copia 5 en 5.2. |
| 195 | `size={14}` `stroke={1.75}` | Icono del aviso de urgencia | |

**Colores usados a mano en la pantalla:** `teal-50`, `teal-700`, `gray-200`, `gray-500`, `gray-600`, `gray-900` y `white`. Son los mismos de los componentes, pero ninguno pasa por un nombre común. Si mañana cambia el color principal, esta pantalla también habría que tocarla a mano: líneas 129 y 158.

**Otros valores fijos (no visuales):** el idioma de la hora, `'es-ES'` (L51), y el retraso de la respuesta simulada, `900` ms (L86).

### 5.2 Componentes copiados en vez de usados

Son piezas que imitan el aspecto de un componente que ya existe, escritas a mano y con pequeñas diferencias. Cada diferencia es una inconsistencia que nadie ha decidido.

| # | En `antes.tsx` | Copia de | Diferencias | Qué faltaba |
|---|---|---|---|---|
| 1 | **Burbuja de la persona**, L157–162 | Los colores de Button `primary` (`Button.tsx` L25: `bg-teal-700 text-white`) y el radio de Card (`Card.tsx` L47: `rounded-xl`) | Mezcla dos componentes que no tienen nada que ver con un mensaje | Un componente de mensaje, por ejemplo `ChatMessage` |
| 2 | **Círculo del icono del estado vacío**, L129–131 | El cuadrado del icono de Card (`Card.tsx` L56–57: `size-10 rounded-lg bg-teal-50 text-teal-700`, icono de 22 px) | Tamaño `size-14` en lugar de `size-10`, `rounded-full` en lugar de `rounded-lg` e icono de 28 px en lugar de 22 | Un componente de icono con fondo (por ejemplo `IconBadge`) o un estado vacío (`EmptyState`) |
| 3 | **Cabecera de la pantalla**, L99–120 | La cabecera de Card (`Card.tsx` L54–71): título, descripción y una acción a la derecha | El título es `h1` con `text-lg` en lugar de `text-base`, y el relleno es `px-4 py-3` en lugar de `p-5` | Un componente de cabecera de página (por ejemplo `PageHeader`) |
| 4 | **Zona del campo para escribir**, L176 | El pie de Card (`Card.tsx` L77: `border-t border-gray-200 px-5 py-3`) | `px-4` en lugar de `px-5` | Un componente para escribir mensajes (por ejemplo `ChatComposer`) |
| 5 | **Aviso de urgencia**, L194–197 | El mensaje de ayuda o de error de Input (`Input.tsx` L86–89 y L91–95): texto pequeño con icono | `text-xs` y `gray-500` en lugar de `text-sm` y `gray-600`. **Input ya tiene la prop `hint`**, que habría puesto este texto debajo del campo y lo habría enlazado a él para los lectores de pantalla | Usar `hint` del Input, o un componente de aviso (`Notice`) |
| 6 | **Títulos del estado vacío**, L133–136 | El título y la descripción de Card (`Card.tsx` L62 y L67) | Título más grande (`text-lg`) y texto con ancho máximo | Un componente `EmptyState` |
| 7 | **Línea de autor y hora**, L153 y L161 | Nada: está repetida dos veces dentro de la pantalla | `mt-2` en una y `mt-1` en la otra, y una alineada a la derecha | Que forme parte de `ChatMessage` |

**Componentes usados para algo que no es lo suyo:**

| En `antes.tsx` | Componente | Problema |
|---|---|---|
| **Mensajes del asistente**, L151–154 | Card | Card es para agrupar información (una medicación, una cita), no para un mensaje. Queda pesado (borde y relleno de 20 px) y obliga a pisar su color de texto (L152). Tampoco usa nada propio de Card (`title`, `description` ni `footer`): solo su caja. |
| **"El asistente está escribiendo…"**, L167 | Badge | Badge es para etiquetas de estado cortas ("Tomada", "Pendiente"), no para un aviso de que algo está pasando. Un lector de pantalla lo anuncia como un mensaje más de la conversación. |

### 5.3 Nombres distintos de los de los componentes

| Línea | Nombre en `antes.tsx` | Nombre en los componentes | Problema |
|---|---|---|---|
| 57, 189 | `waiting` | `loading` (Button, `Button.tsx` L17) | El mismo concepto, "esperando una respuesta", con dos nombres. En la línea 189 se traduce de uno a otro: `loading={waiting}`. |
| 21 | `from: 'user' \| 'assistant'` | `variant` (Button, Card) o `tone` (Badge) | Para distinguir los dos tipos de mensaje se inventa un tercer nombre. Cuando exista `ChatMessage`, habrá que decidir si es `variant`, `from` o `role`. |
| 15 | `export const title` | `title` (prop de Card, `Card.tsx` L8) | Mismo nombre, otro significado: aquí es el nombre de la pantalla en el menú, y en Card es el título visible de la tarjeta. |
| 54 · nombre del archivo | `AntesScreen` · `antes.tsx` · dirección `#/antes` | Componentes con nombres en inglés (`Button`, `Card`…) | Mezcla español e inglés en el código. Las variantes e historias se pasaron al inglés, pero las pantallas no tienen una regla. |
| 98, 122, 175 | Comentarios "Cabecera", "Historial o estado vacío", "Campo para escribir" | — | Son las piezas que faltan, nombradas en español y solo en comentarios. Si se crean componentes, conviene que sus nombres (`PageHeader`, `EmptyState`, `ChatComposer`…) salgan de aquí y se decidan una vez. |
| 56, 182 | `draft` | `value` (Input) | Es un nombre razonable dentro de la pantalla, pero el componente de escribir mensajes que falta tendrá que decidir si expone `value` o `draft`. |

### Conclusiones

1. **Sin reglas, la pantalla copia en lugar de reutilizar.** De las 7 piezas que faltaban, ninguna se pidió como componente. Se imitaron a mano con valores parecidos pero no iguales.
2. **Los componentes existentes no cubren una pantalla de chat.** Faltan `ChatMessage`, `EmptyState`, `PageHeader` y `ChatComposer`, como mínimo.
3. **Input tenía la solución para el aviso de urgencia (`hint`) y no se usó.** Con la sección 4 de esta auditoría delante, probablemente sí se habría usado. Las convenciones escritas cambian el resultado.
4. **Aparecen el primer valor arbitrario (`max-w-[85%]`) y otro gris para el texto secundario** (`gray-500` en lugar del `gray-600` de los componentes). Sin tokens, cada pantalla añade sus propios valores.

---

## Próximos pasos sugeridos (no aplicados)

Esta auditoría solo describe; no cambia nada. Ordenados por impacto:

1. **Crear tokens de color** (por ejemplo `primary`, `danger`, `disabled`) para que `teal-700`, los tres rojos y los dos grises de desactivado tengan un solo nombre y un solo sitio.
2. **Unificar los nombres de estilo**: decidir si Badge pasa a usar `variant` y separar el `danger` de Button del de Badge.
3. **Documentar en `AGENTS.md` las convenciones no evidentes** de la sección 4, sobre todo la 5 (el icono se pasa sin `< />`), la 10 (`className` en Input) y la 7 (`aria-label` obligatorio en botones solo icono).
