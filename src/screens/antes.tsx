import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  IconInfoCircle,
  IconMessageCircleHeart,
  IconPlus,
  IconSend,
  IconSparkles,
} from '@tabler/icons-react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Input } from '../components/Input'

/** Nombre de la pantalla en el menú. */
export const title = 'Asistente (antes)'

// Pantalla del asistente de IA hecha SOLO con los componentes que ya existen
// (Button, Input, Card y Badge). Las burbujas del usuario y el estado vacío
// no tienen componente propio todavía y están montados con clases de Tailwind.

type Message = { id: number; from: 'user' | 'assistant'; text: string; time: string }

const exampleHistory: Message[] = [
  {
    id: 1,
    from: 'assistant',
    text: 'Hola, soy el asistente de gema. ¿Cómo te encuentras hoy?',
    time: '09:30',
  },
  {
    id: 2,
    from: 'user',
    text: 'Bastante cansado. Esta semana he dormido mal.',
    time: '09:31',
  },
  {
    id: 3,
    from: 'assistant',
    text: 'Siento oírlo. ¿Ha cambiado algo últimamente, como la medicación, los horarios o el estrés? Si quieres, lo apunto en tus notas para comentarlo en tu próxima cita.',
    time: '09:31',
  },
]

const suggestions = [
  'Me duele la cabeza desde ayer',
  '¿Cuándo tengo que tomar la medicación?',
  'Quiero preparar mi próxima cita',
]

function now() {
  return new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

export default function AntesScreen() {
  const [messages, setMessages] = useState<Message[]>(exampleHistory)
  const [draft, setDraft] = useState('')
  const [waiting, setWaiting] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  // Al llegar un mensaje nuevo, baja hasta el final de la conversación.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, waiting])

  function send(text: string) {
    const clean = text.trim()
    if (!clean || waiting) return
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: 'user', text: clean, time: now() },
    ])
    setDraft('')
    setWaiting(true)
    // Respuesta simulada: todavía no hay un agente de IA de verdad.
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          from: 'assistant',
          text: 'Gracias por contármelo. ¿Desde cuándo te pasa y cómo de intenso es, del 1 al 10?',
          time: now(),
        },
      ])
      setWaiting(false)
    }, 900)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  const isEmpty = messages.length === 0

  return (
    <main className="mx-auto flex h-full max-w-3xl flex-col">
      {/* Cabecera */}
      <header className="flex items-center gap-3 border-b border-gray-200 px-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">Asistente</h1>
            <Badge tone="info" size="sm" icon={IconSparkles}>
              IA
            </Badge>
          </div>
          <p className="truncate text-sm text-gray-600">
            Cuéntame cómo te sientes. No sustituye a tu médico.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          icon={IconPlus}
          onClick={() => setMessages([])}
          disabled={isEmpty || waiting}
        >
          Nueva conversación
        </Button>
      </header>

      {/* Historial o estado vacío */}
      <section
        aria-label="Conversación"
        className="min-h-0 flex-1 overflow-y-auto px-4 py-6"
      >
        {isEmpty ? (
          <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <IconMessageCircleHeart size={28} stroke={1.75} aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">¿Cómo te encuentras hoy?</h2>
              <p className="max-w-sm text-sm text-gray-600">
                Escribe lo que sientes o elige una de estas ideas para empezar.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((s) => (
                <Button key={s} variant="secondary" size="sm" onClick={() => send(s)}>
                  {s}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <ol role="log" aria-live="polite" className="flex flex-col gap-4">
            {messages.map((m) =>
              m.from === 'assistant' ? (
                <li key={m.id} className="max-w-[85%] self-start">
                  <Card>
                    <p className="text-gray-900">{m.text}</p>
                    <p className="mt-2 text-xs text-gray-500">Asistente · {m.time}</p>
                  </Card>
                </li>
              ) : (
                <li key={m.id} className="max-w-[85%] self-end">
                  <div className="rounded-xl bg-teal-700 px-4 py-3 text-sm text-white">
                    {m.text}
                  </div>
                  <p className="mt-1 text-right text-xs text-gray-500">Tú · {m.time}</p>
                </li>
              ),
            )}
            {waiting && (
              <li className="self-start">
                <Badge tone="neutral">El asistente está escribiendo…</Badge>
              </li>
            )}
          </ol>
        )}
        <div ref={endRef} />
      </section>

      {/* Campo para escribir */}
      <footer className="border-t border-gray-200 px-4 py-3">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <Input
            className="flex-1"
            label="Tu mensaje"
            placeholder="Escribe cómo te sientes…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
          />
          <Button
            type="submit"
            icon={IconSend}
            loading={waiting}
            disabled={!draft.trim() && !waiting}
            aria-label="Enviar mensaje"
          />
        </form>
        <p className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <IconInfoCircle size={14} stroke={1.75} aria-hidden="true" />
          Si es una urgencia, llama al 112.
        </p>
      </footer>
    </main>
  )
}
