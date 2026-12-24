import { useRef, useState } from 'react'
import type { DashboardConfig } from './config'

export interface Adapter {
  state(id: string): string | undefined
  set(id: string, on: boolean): Promise<void>
}

const columns = [
  'grid-cols-1',
  'grid-cols-1 @sm:grid-cols-2',
  'grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-3',
  'grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-4',
]

export function Dashboard({ config, adapter }: { config: DashboardConfig; adapter: Adapter }) {
  const [selected, select] = useState(config.default_view)
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set())
  const [error, setError] = useState('')
  const executing = useRef(new Set<string>())
  const view = config.views.find(item => item.id === selected) ?? config.views[0]

  async function toggle(id: string, label: string) {
    const state = adapter.state(id)
    if ((state !== 'on' && state !== 'off') || executing.current.has(id)) return
    executing.current.add(id)
    setPending(new Set(executing.current))
    setError('')
    try {
      await adapter.set(id, state === 'off')
    } catch {
      setError(`Could not control ${label}. Try again.`)
    } finally {
      executing.current.delete(id)
      setPending(new Set(executing.current))
    }
  }

  return (
    <main className={`@container rounded-3xl p-6 font-sans ${config.theme === 'dark' ? 'bg-[#11272a] text-stone-50' : 'bg-stone-100 text-stone-900'}`}>
      <h1 className="text-4xl font-semibold tracking-tight">{config.title}</h1>
      {config.views.length > 1 && (
        <nav aria-label="Dashboard views" className="mt-4 flex flex-wrap gap-2">
          {config.views.map(item => <button key={item.id} type="button" onClick={() => select(item.id)}
            aria-current={view.id === item.id ? 'page' : undefined}
            className="min-h-12 cursor-pointer rounded-full border border-current px-4 aria-[current=page]:bg-amber-200 aria-[current=page]:text-stone-950 focus-visible:outline-2">
            {item.title}
          </button>)}
        </nav>
      )}
      {view.cards.map((card, index) => (
        <section key={index} className="mt-6">
          <h2 className="mb-3 text-lg font-medium">{card.title}</h2>
          <div className={`grid gap-3 ${columns[view.columns - 1]}`}>
            {card.entities.map((entity, entityIndex) => {
              const state = adapter.state(entity.id)
              const available = state === 'on' || state === 'off'
              const busy = pending.has(entity.id)
              return (
                <button key={entityIndex} type="button" aria-pressed={state === 'on'}
                  disabled={!available || busy} onClick={() => void toggle(entity.id, entity.label)}
                  className="min-h-24 cursor-pointer touch-manipulation rounded-2xl border border-current/25 bg-current/5 p-4 text-left focus-visible:outline-2 aria-pressed:bg-amber-200 aria-pressed:text-stone-950 disabled:cursor-default disabled:opacity-60">
                  <span className="block text-xl font-medium">{entity.label}</span>
                  <span>{busy ? 'Working…' : !available ? 'Unavailable' : state === 'on' ? 'On' : 'Off'}</span>
                </button>
              )
            })}
          </div>
        </section>
      ))}
      {error && <p role="alert" className="mt-4">{error}</p>}
    </main>
  )
}
