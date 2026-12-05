import { useSyncExternalStore, type ComponentType } from 'react'
import TailwindPage from './TailwindPage'

// Índice de la app: un menú arriba y, debajo, la página elegida.
// Cada página tiene su propia dirección con # (por ejemplo, #/antes).
//
// Las pantallas se encuentran solas: cualquier archivo de src/screens/
// aparece en el menú, con la dirección #/<nombre-del-archivo>.
// Cada pantalla exporta su componente por defecto y, si quiere,
// un `title` con el nombre que se ve en el menú.

type ScreenModule = { default: ComponentType; title?: string }

const screenModules = import.meta.glob<ScreenModule>('./screens/*.tsx', {
  eager: true,
})

type Page = { path: string; title: string; Component: ComponentType }

const pages: Page[] = [
  { path: 'tailwind', title: 'Tailwind', Component: TailwindPage },
  ...Object.entries(screenModules)
    .map(([file, module]) => {
      const path = file.replace('./screens/', '').replace(/\.tsx$/, '')
      return { path, title: module.title ?? path, Component: module.default }
    })
    .sort((a, b) => a.path.localeCompare(b.path)),
]

const defaultPath = pages[0].path

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getHashPath() {
  return window.location.hash.replace(/^#\/?/, '')
}

function App() {
  const path = useSyncExternalStore(subscribe, getHashPath) || defaultPath
  const page = pages.find((p) => p.path === path)

  return (
    <div className="flex h-dvh flex-col bg-white text-gray-900">
      <nav
        aria-label="Páginas"
        className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-gray-200 px-4 py-2"
      >
        <span className="mr-3 font-semibold whitespace-nowrap">gema DS</span>
        {pages.map((p) => (
          <a
            key={p.path}
            href={`#/${p.path}`}
            aria-current={p.path === path ? 'page' : undefined}
            className={[
              'rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700',
              p.path === path
                ? 'bg-teal-50 text-teal-800'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
            ].join(' ')}
          >
            {p.title}
          </a>
        ))}
      </nav>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {page ? (
          <page.Component />
        ) : (
          <main className="p-8">
            <h1 className="text-xl font-semibold">No existe la página “{path}”</h1>
            <p className="mt-2 text-gray-600">Elige una en el menú de arriba.</p>
          </main>
        )}
      </div>
    </div>
  )
}

export default App
