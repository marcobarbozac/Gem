# AGENTS.md

Manual de trabajo para cualquier agente (o persona) que toque este repositorio. Léelo antes de cada tarea.

## Qué es

**gema DS** es el design system de **gema**, una app de salud. En gema, cada persona tiene su portal con sus recetas y medicación, sus análisis y chequeos, sus citas, sus consultas grabadas con notas, un agente de IA con el que hablar de cómo se siente, sus objetivos de revisiones anuales (vista, dientes, medicina general) y un panel de datos y métricas.

gema DS reúne los fundamentos (tokens), los componentes y los patrones con los que se construye la interfaz de gema. Más contexto en [README.md](./README.md).

## Tecnología

- **React con TypeScript**, sobre **Vite**.
- **Tailwind CSS** para los estilos.
- **Tabler Icons** para los iconos (paquete `@tabler/icons-react`).
- **Ninguna librería de componentes.** Los componentes se crean desde cero en este repo. No añadas MUI, Chakra, shadcn/ui, Radix, Headless UI ni similares.

Si una tarea parece necesitar otra dependencia, explica para qué y pide confirmación antes de instalarla.

## Cómo trabajamos

- **En español:** conversación, explicaciones, mensajes de commit y descripciones de PR.
- **Siempre en una rama con PR.** Nunca subas cambios directamente a `main`. Crea una rama, sube los cambios y abre una pull request.
- **Explica los cambios sin jerga.** En cada PR, cuenta qué ha cambiado y por qué, de forma que lo entienda alguien que no programa. Si un término técnico es inevitable, explícalo en una frase.
- **`package.json` y `package-lock.json` van juntos.** Si cambias `package.json`, actualiza `package-lock.json` (con `npm install`) en la misma PR.

## Decisiones

Las decisiones del design system viven en [`docs/adr/`](./docs/adr/). Cada una es un ADR: un documento corto que explica qué se decidió y por qué.

- **Léelas antes de proponer** cualquier cambio que afecte al alcance o a los principios de gema DS.
- **Nunca las contradigas** sin escribir antes un ADR nuevo que lo diga. Si una tarea choca con un ADR, para y avisa en vez de seguir.
- **Cada ADR nuevo se apunta en esta lista** en la misma PR que lo crea.

| ADR | Qué decide | Estado |
|---|---|---|
| [ADR-001 · Alcance y principios](./docs/adr/001-alcance.md) | Qué cubre gema DS y los cinco principios que se comprueban en cada PR | Aceptado |
