# ADR-001 · Alcance y principios

- **Autor:** marcobarbozac
- **Fecha:** 5 de diciembre de 2026
- **Contexto de referencia:** [`docs/audit.md`](../audit.md) (secciones 1 a 5) y la rama `antes`, que guarda el design system tal como estaba antes de este ADR.

## Estado

**Aceptado.**

Desde que se fusiona, este ADR es la regla para todo cambio en gema DS. Para cambiar una decisión, hay que escribir un ADR nuevo que lo diga; este no se edita.

## Contexto

**gema** es una app de salud. Cada persona tiene en su portal sus recetas y su medicación, sus análisis y chequeos, sus citas, sus consultas grabadas con notas, un asistente de IA con el que hablar de cómo se siente, sus objetivos de revisiones anuales y un panel de datos y métricas.

**gema DS** es su design system: los tokens, los componentes y los patrones con los que se construye la interfaz de gema. Hoy tiene cuatro componentes (Button, Input, Card y Badge), una página de Storybook por componente y una pantalla de prueba, `src/screens/antes.tsx`.

Hasta ahora no había reglas. La auditoría (`docs/audit.md`) muestra lo que pasa sin ellas:

- **No hay tokens.** Cada color, espaciado y radio es una clase de Tailwind escrita a mano dentro de cada componente. El mismo significado tiene valores distintos: **tres rojos** para error o peligro (`red-600`, `red-700` y `red-800`) y **dos grises** para "desactivado" (`gray-100` y `gray-200`). Ver secciones 2 y 3.
- **Los nombres no son coherentes.** Badge llama `tone` a lo que Button y Card llaman `variant`, y `danger` significa una cosa en Button (una acción que borra) y otra en Badge (un dato preocupante). Hay 20 nombres que un agente no adivinaría. Ver sección 4.
- **Sin reglas, las pantallas copian en lugar de usar.** La pantalla del asistente tiene casi 50 valores escritos a mano, el primer valor arbitrario del proyecto (`max-w-[85%]`) y 7 piezas que imitan Card, Button o Input con pequeñas diferencias. Además, no usó la prop `hint` de Input, que ya resolvía el aviso de urgencia. Ver sección 5.

En una app de salud estas inconsistencias no son solo estéticas. Un rojo que a veces es "error del formulario" y a veces "dato médico preocupante", o un aviso médico que en el móvil se corta, cambian lo que la persona entiende sobre su salud.

Hace falta fijar qué cubre gema DS y unas reglas que se puedan comprobar en cada cambio.

## Decisión

### Alcance

**Dentro:**

- **Una sola plataforma: la web,** con React y TypeScript sobre Vite.
- **Una sola marca:** gema. No se prepara el sistema para varias marcas.
- **Componentes propios,** hechos desde cero en este repositorio, sin librerías de componentes (MUI, Chakra, shadcn/ui, Radix, Headless UI ni similares).
- **Tailwind CSS** para los estilos y **Tabler Icons** (`@tabler/icons-react`) para los iconos.
- **Storybook** como escaparate y documentación de los componentes.

**Fuera, hasta que otro ADR diga lo contrario:**

- **Apps nativas** (iOS, Android), **emails** e **informes en PDF**.
- **Modo oscuro.**
- **Gráficos.** El panel de datos y métricas de gema queda sin gráficos por ahora. La decisión de si se hacen propios o con una librería se tomará en un ADR aparte.
- **Varias marcas o temas.**

### Principios

Cada principio tiene una forma de comprobarlo. Se revisan a mano en cada PR con la [lista de comprobación](#lista-de-comprobación-para-cada-pr) de abajo.

| # | Principio | Cómo se comprueba |
|---|---|---|
| **P1** | **Todo valor visual sale de un token.** Colores, espaciados, radios, tamaños de texto y tamaños de icono se toman de los tokens de gema DS, nunca escritos a mano. | En los archivos cambiados de `src/components/` y `src/screens/` no aparece ningún color de la paleta de Tailwind (`teal-700`, `gray-200`…), ningún valor hex (`#…`), ningún `px` y ningún valor arbitrario (`[…]`). Los números de tamaño de icono salen de un token, no de un número suelto. |
| **P2** | **Las pantallas solo usan componentes de gema DS. Si falta una pieza, se para y se avisa: no se construye nada.** No se copia el aspecto de un componente ni se fabrica uno a mano dentro de una pantalla. Lo que falte se pide como componente nuevo, en su propia PR, antes de seguir con la pantalla. | En los archivos de `src/screens/` cambiados, todo lo visible es un componente de `src/components/` o una etiqueta HTML sin estilos propios (por ejemplo, la estructura de la página). Si la PR necesitaba una pieza que no existía, su descripción lo dice y la pantalla no la incluye hecha a mano. |
| **P3** | **Todo componente está documentado antes de usarse:** tiene su historia en Storybook con todas sus variantes, tamaños y estados, y su fila en `docs/componentes.md`. | Cada componente nuevo o cambiado tiene `src/components/<Componente>.stories.tsx` con una historia por variante y estado, y su fila con ✅ en `docs/componentes.md`. |
| **P4** | **Los nombres son coherentes en todo gema DS.** El estilo se llama siempre `variant`; el tamaño, `size`, con `sm` · `md` · `lg`; el mismo concepto tiene el mismo nombre en todas partes (por ejemplo, `loading`, nunca `waiting`); el código va en inglés y los textos que ve la persona, en español. | Ninguna prop nueva repite con otro nombre un concepto que ya existe en otro componente. Los nombres de componentes, props, variantes, historias y archivos están en inglés, y los textos visibles en español. |
| **P5** | **Accesible en todo: WCAG 2.2 nivel AA.** Sin excepciones por pantalla ni por componente. | Contraste mínimo de 4,5:1 en texto y de 3:1 en bordes, iconos con significado y foco. Todo se puede usar con teclado y el foco se ve. Todo campo tiene etiqueta. Los iconos decorativos se ocultan a los lectores de pantalla y los botones solo con icono tienen `aria-label`. Las zonas que se pulsan miden al menos 24 × 24 px. Nada se corta ni se sale de la pantalla a 320 px de ancho. |

### Lista de comprobación para cada PR

Quien revisa la PR marca cada punto. Si alguno no se cumple, la PR no se fusiona, o su descripción explica por qué y qué ADR lo permite.

- [ ] **Alcance:** el cambio es para la web, con React, para la marca gema, sin modo oscuro y sin gráficos.
- [ ] **P1 · Tokens:** en los archivos cambiados de `src/components/` y `src/screens/` no hay colores de Tailwind, hex, `px` ni valores `[…]` escritos a mano.
- [ ] **P2 · Piezas que faltan:** las pantallas solo usan componentes de gema DS. Si faltaba alguna pieza, la PR lo avisa y no la construye a mano.
- [ ] **P3 · Documentación:** cada componente nuevo o cambiado tiene su historia en Storybook con todas sus variantes y estados, y su fila en `docs/componentes.md`.
- [ ] **P4 · Nombres:** `variant` para el estilo y `size` con `sm` · `md` · `lg`; ningún concepto repetido con otro nombre; código en inglés y textos en español.
- [ ] **P5 · Accesibilidad (WCAG 2.2 AA):** contraste suficiente, uso completo con teclado y foco visible, etiquetas en los campos, `aria-label` en botones solo con icono y zonas pulsables de al menos 24 × 24 px. Probado en Storybook o en el navegador, también a 320 px de ancho.

## Consecuencias

### Lo que mejora

- **Hay una respuesta escrita** a "¿esto entra en gema DS?" y a "¿este cambio está bien hecho?". Ya no depende de quién haga la PR, sea una persona o un agente.
- **Un cambio de marca se hace en un solo sitio.** Cambiar el color principal, el rojo de error o el gris de desactivado será cambiar un token, no buscar clases por todos los archivos.
- **Las piezas que faltan salen a la luz** en lugar de quedar escondidas como copias dentro de las pantallas. Cada una se convierte en una petición de componente.
- **La accesibilidad tiene un listón medible** y se revisa en cada PR, no al final.
- **Se puede comparar el antes y el después.** La rama `antes` guarda el estado sin reglas, y las siguientes pantallas se harán con estas reglas.

### Lo que cuesta

- **Hoy el código no cumple este ADR.** Sin tokens, **P1 no se puede cumplir** hasta que se creen. Badge usa `tone` en lugar de `variant` y no tiene tamaño `lg` (**P4**). La pantalla `src/screens/antes.tsx` incumple **P1, P2 y P4** en casi todas sus líneas. Se corregirá en PRs propias. Hasta entonces, una PR solo tiene que cumplir los principios en lo que cambia; no está obligada a arreglar todo lo anterior.
- **Primero van los tokens.** Antes de construir pantallas nuevas hay que crear los tokens de color, espaciado, radio, texto e iconos. Si no, P1 bloquea cualquier trabajo visual.
- **"Parar y avisar" frena las pantallas.** Una pantalla que necesite una pieza nueva no se termina hasta que esa pieza exista como componente. La pantalla del asistente, por ejemplo, necesita al menos `ChatMessage`, `EmptyState`, `PageHeader` y `ChatComposer` (`docs/audit.md`, sección 5).
- **El panel de datos y métricas no se puede construir todavía.** Es parte central de gema, pero los gráficos quedan fuera de este ADR. Cualquier pantalla del panel que los necesite se parará y avisará, según P2, hasta que exista un ADR sobre gráficos.
- **La revisión es manual.** Depende de que quien revise lea la lista de verdad en cada PR. Con el tiempo, partes de la lista (P1 y P3, sobre todo) se podrán comprobar de forma automática.
- **Cambiar de idea cuesta un ADR.** Añadir el modo oscuro, una app nativa o una segunda marca exige escribir un ADR nuevo que sustituya la parte correspondiente de este.
