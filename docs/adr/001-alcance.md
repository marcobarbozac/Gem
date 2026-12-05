# ADR-001 · Alcance y principios

- **Autor:** marcobarbozac
- **Fecha:** 5 de diciembre de 2026
- **Contexto de referencia:** [`docs/audit.md`](../audit.md) (secciones 1 a 5) y la rama `antes`, que guarda el design system tal como estaba antes de este ADR.

## Estado

**Aceptado.**

Desde que se fusiona, este ADR es la regla para todo cambio en gema DS. Para cambiar una decisión, hay que escribir un ADR nuevo que lo diga; este no se edita.

**Revisión del 5 de diciembre de 2026:** se reescribieron los cinco principios para que cada uno se pueda comprobar revisando el código o mirándolo en Storybook. No se cambia ninguna decisión del alcance. Es la única excepción a la regla anterior y se hace antes de que ningún trabajo se haya basado en este ADR.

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

**P1 · Todo valor visual sale de un token.**
Los colores, radios, sombras, tamaños de texto y tamaños de icono se toman de los tokens de gema DS. Los tokens se definen en un solo sitio: el bloque `@theme` de `src/index.css`. Los espaciados (rellenos, márgenes, separaciones, anchos y altos) usan la escala de Tailwind. Nada visual se escribe a mano: ni colores de la paleta de Tailwind (`teal-700`, `gray-200`…), ni valores hex (`#…`), ni valores arbitrarios (`[…]`), ni tamaños de icono con un número suelto.

**P2 · Las pantallas solo combinan componentes; si falta una pieza, se para y se avisa.**
En `src/screens/`, todo lo que se ve (colores, bordes, radios, sombras, textos con estilo, iconos con fondo…) lo pone un componente de `src/components/`. La pantalla solo coloca esos componentes en la página, y para eso usa únicamente clases de colocación: `flex`, `grid`, `gap-*`, `p-*`, `m-*`, `w-*`, `h-*`, `max-w-*`, `overflow-*` y posición. Si falta una pieza, no se fabrica a mano dentro de la pantalla: la PR lo dice en su descripción, con el nombre de la pieza que falta, y esa pieza se pide como componente nuevo en su propia PR.

**P3 · Todo componente se puede ver entero en Storybook antes de usarse.**
Cada componente tiene en Storybook una historia por cada valor de `variant`, una historia que muestra todos sus valores de `size` y una historia por cada estado que tenga (`disabled`, `loading`, `error`…). Además, tiene su fila con ✅ en `docs/componentes.md`.

**P4 · Los nombres siguen el vocabulario común de gema DS.**
Las props usan los nombres de esta tabla. Un concepto nuevo, que no esté aquí, se añade a la tabla en la misma PR que lo usa por primera vez.

| Concepto | Nombre | Valores |
|---|---|---|
| Estilo del componente | `variant` | Los que defina cada componente, en inglés |
| Tamaño | `size` | `sm` · `md` · `lg` (un componente puede tener menos, nunca otros) |
| Esperando una respuesta | `loading` | `true` · `false` |
| No se puede usar | `disabled` | `true` · `false` |
| Icono | `icon` | Un icono de Tabler, pasado sin `< />` (`icon={IconPlus}`) |
| Etiqueta visible de un campo | `label` | Texto |
| Ayuda bajo un campo | `hint` | Texto |
| Mensaje de error | `error` | Texto |

Los nombres de componentes, props, valores, historias y archivos van en inglés. Los textos que ve la persona van en español.

**P5 · Accesible: WCAG 2.2 nivel AA, comprobado con 6 pruebas.**
Cada componente y cada pantalla pasa estas 6 pruebas mínimas:

1. **Contraste:** el texto tiene al menos 4,5:1 sobre su fondo, y los bordes, iconos con significado y el anillo de foco, al menos 3:1. Se mide con el medidor de contraste del navegador.
2. **Teclado:** todo lo que se puede pulsar se alcanza con la tecla Tab y se activa con Enter o Espacio, en un orden lógico.
3. **Foco visible:** al llegar con Tab, se ve claramente qué elemento está seleccionado.
4. **Nombres para lectores de pantalla:** todo campo tiene `label`, todo botón solo con icono tiene `aria-label` y los iconos decorativos llevan `aria-hidden="true"`.
5. **Tamaño de lo que se pulsa:** cada botón, enlace o casilla mide al menos 24 × 24 px.
6. **Pantallas estrechas:** a 320 px de ancho no se corta ningún texto ni aparece desplazamiento horizontal en la página.

Pasar estas 6 pruebas no garantiza todo WCAG 2.2 AA, pero sí lo que más falla en un design system. Si una revisión encuentra otro fallo de AA, también se corrige.

### Cómo se comprueba cada principio

| Principio | Se comprueba… | Qué hay que mirar |
|---|---|---|
| **P1 · Tokens** | **Revisando el código** | En los archivos cambiados de `src/components/` y `src/screens/`, ningún nombre de color de la paleta de Tailwind (`red-`, `gray-`, `teal-`…), ningún `#`, ningún `[…]` en las clases y ningún `size={número}` en los iconos. Los colores, radios, sombras y tamaños que aparecen existen en el bloque `@theme` de `src/index.css`. |
| **P2 · Solo componentes** | **Revisando el código** | En los archivos cambiados de `src/screens/`, las clases solo son de colocación (`flex`, `grid`, `gap-*`, `p-*`, `m-*`, `w-*`, `h-*`, `max-w-*`, `overflow-*`, posición). No hay colores, bordes, radios, sombras ni tamaños de texto. Si la PR necesitaba una pieza que no existía, su descripción la nombra. |
| **P3 · Storybook** | **Mirándolo en Storybook** | En el menú de Storybook, el componente tiene una historia por cada `variant`, una de tamaños y una por cada estado, y ninguna da error. En `docs/componentes.md`, su fila tiene ✅. |
| **P4 · Nombres** | **Revisando el código** | Las props del componente están en la tabla de vocabulario de P4, o la PR las añade a ella. Ningún nombre de componente, prop, valor, historia o archivo está en español. |
| **P5 · Accesibilidad** | **Mirándolo en Storybook** (pruebas 1, 2, 3, 5 y 6) y **revisando el código** (prueba 4) | En Storybook: medir el contraste con el navegador, recorrer el componente solo con el teclado, ver el foco, comprobar el tamaño de lo que se pulsa y poner el visor a 320 px de ancho. En el código: `label`, `aria-label` y `aria-hidden` donde corresponde. |

### Lista de comprobación para cada PR

Quien revisa la PR marca cada punto. Si alguno no se cumple, la PR no se fusiona, o su descripción explica por qué y qué ADR lo permite.

- [ ] **Alcance:** el cambio es para la web, con React, para la marca gema, sin modo oscuro y sin gráficos.
- [ ] **P1 · Tokens** (código): sin colores de la paleta de Tailwind, `#`, `[…]` ni `size={número}` en los archivos cambiados de `src/components/` y `src/screens/`. Lo que se usa existe en `@theme` de `src/index.css`.
- [ ] **P2 · Solo componentes** (código): en `src/screens/`, solo clases de colocación. Las piezas que faltaban están nombradas en la descripción de la PR.
- [ ] **P3 · Storybook** (Storybook): una historia por `variant`, una de tamaños y una por estado, sin errores. Fila con ✅ en `docs/componentes.md`.
- [ ] **P4 · Nombres** (código): props del vocabulario de P4, o añadidas a él en esta PR. Código en inglés y textos en español.
- [ ] **P5 · Accesibilidad** (Storybook y código): contraste de 4,5:1 y 3:1, teclado, foco visible, `label` / `aria-label` / `aria-hidden`, zonas pulsables de 24 × 24 px y sin cortes a 320 px.

## Consecuencias

### Lo que mejora

- **Hay una respuesta escrita** a "¿esto entra en gema DS?" y a "¿este cambio está bien hecho?". Ya no depende de quién haga la PR, sea una persona o un agente.
- **Un cambio de marca se hace en un solo sitio.** Cambiar el color principal, el rojo de error o el gris de desactivado será cambiar un token, no buscar clases por todos los archivos.
- **Las piezas que faltan salen a la luz** en lugar de quedar escondidas como copias dentro de las pantallas. Cada una se convierte en una petición de componente.
- **La accesibilidad tiene un listón medible** y se revisa en cada PR, no al final.
- **Se puede comparar el antes y el después.** La rama `antes` guarda el estado sin reglas, y las siguientes pantallas se harán con estas reglas.

### Lo que cuesta

- **Hoy el código no cumple este ADR.** Sin tokens, **P1 no se puede cumplir** hasta que se creen en el bloque `@theme` de `src/index.css`. Badge usa `tone` en lugar de `variant` y no tiene tamaño `lg` (**P4**). La pantalla `src/screens/antes.tsx` incumple **P1, P2 y P4** en casi todas sus líneas. Se corregirá en PRs propias. Hasta entonces, una PR solo tiene que cumplir los principios en lo que cambia; no está obligada a arreglar todo lo anterior.
- **Primero van los tokens.** Antes de construir pantallas nuevas hay que crear los tokens de color, espaciado, radio, texto e iconos. Si no, P1 bloquea cualquier trabajo visual.
- **"Parar y avisar" frena las pantallas.** Una pantalla que necesite una pieza nueva no se termina hasta que esa pieza exista como componente. La pantalla del asistente, por ejemplo, necesita al menos `ChatMessage`, `EmptyState`, `PageHeader` y `ChatComposer` (`docs/audit.md`, sección 5).
- **El panel de datos y métricas no se puede construir todavía.** Es parte central de gema, pero los gráficos quedan fuera de este ADR. Cualquier pantalla del panel que los necesite se parará y avisará, según P2, hasta que exista un ADR sobre gráficos.
- **La revisión es manual.** Depende de que quien revise lea la lista de verdad en cada PR. Con el tiempo, partes de la lista (P1 y P3, sobre todo) se podrán comprobar de forma automática.
- **Cambiar de idea cuesta un ADR.** Añadir el modo oscuro, una app nativa o una segunda marca exige escribir un ADR nuevo que sustituya la parte correspondiente de este.
