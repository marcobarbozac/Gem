# gema DS

El design system de **gema**.

> **Estado:** 🌱 Fase inicial. El repositorio acaba de arrancar: todavía no hay componentes, tokens ni Storybook publicados.

---

## Qué es gema

gema es una app de salud personal. Cada persona entra en su portal y tiene en un solo sitio todo lo que tiene que ver con su salud:

- **Recetas y medicación:** qué tiene que tomar y cuándo.
- **Análisis y chequeos:** las pruebas que se ha hecho a lo largo del año.
- **Citas:** las próximas visitas (médico de cabecera, dentista, oftalmólogo…).
- **Consultas grabadas y notas:** puede grabar lo que le dicen en consulta y apuntar lo importante para no olvidarlo.
- **Agente de IA:** una conversación para contar cómo se siente y ordenar lo que le preocupa.
- **Objetivos de revisiones:** metas anuales para revisarse la vista, los dientes o ir a medicina general.
- **Panel de datos y métricas:** una vista para seguir todo lo anterior de un vistazo.

## Qué es gema DS

gema DS es la base común de diseño y código con la que se construyen las pantallas de gema. Recoge:

- **Fundamentos (tokens):** color, tipografía, espaciado, radios, sombras y movimiento.
- **Componentes:** piezas reutilizables en React (botones, campos, tarjetas, listas, etc.).
- **Patrones:** soluciones para los casos propios de gema (una toma de medicación, un resultado de análisis, una cita, un objetivo anual…).
- **Documentación:** cómo y cuándo usar cada pieza, publicada en Storybook.

El objetivo es que gema sea coherente, accesible y rápido de construir, sin que cada pantalla reinvente sus propias piezas.

## Para quién es

- **Diseño:** para diseñar pantallas de gema con piezas que ya existen en código.
- **Desarrollo frontend:** para montar la interfaz con componentes probados en lugar de hacerlos desde cero.
- **Producto y negocio:** para ver qué hay disponible y hablar todos el mismo idioma.

Quien usa la app final, el paciente, no usa gema DS directamente, pero es quien sale ganando: una interfaz clara y predecible es especialmente importante cuando se trata de su salud.

## Qué vamos a construir

| Bloque | Contenido |
|---|---|
| **Fundamentos** | Tokens de color (con modo claro y oscuro), tipografía, espaciado, iconografía |
| **Componentes base** | Botón, campo de texto, selector, checkbox, tarjeta, etiqueta, aviso, modal, navegación |
| **Componentes de dominio** | Tarjeta de medicación, resultado de análisis, cita, grabación de consulta, nota, objetivo de revisión |
| **Conversación** | Burbujas de chat y estados del agente de IA (escribiendo, error, sugerencias) |
| **Datos y métricas** | Gráficos, indicadores de progreso y piezas para el panel |
| **Documentación** | Storybook con ejemplos, buenas prácticas y criterios de accesibilidad |

### Principios

- **Claridad antes que densidad:** la información de salud tiene que entenderse a la primera.
- **Accesible por defecto:** objetivo WCAG 2.2 AA (contraste, teclado, lectores de pantalla, tamaños de toque).
- **Calma:** nada de alarmismo visual innecesario; los avisos tienen que ser proporcionados a lo que comunican.
- **Privacidad visible:** el diseño deja claro qué se graba, qué se guarda y quién lo ve.

## Tecnología

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Storybook](https://storybook.js.org/)

### Requisitos

- Git
- Node.js LTS (22.12 o superior; recomendado 24)

Las instrucciones de instalación y arranque se añadirán cuando el proyecto esté inicializado.

## Estado

| Área | Estado |
|---|---|
| Repositorio | ✅ Creado |
| Proyecto React + Vite | ⏳ Pendiente |
| Storybook | ⏳ Pendiente |
| Tokens | ⏳ Pendiente |
| Componentes base | ⏳ Pendiente |
| Componentes de dominio | ⏳ Pendiente |
