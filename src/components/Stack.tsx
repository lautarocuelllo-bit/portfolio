import { STACK } from '../data'
import { Reveal } from './Reveal'

export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Con qué trabajo</h2>
      </Reveal>
      {/* 4 grupos en desktop, 2 en mobile y tablet. */}
      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {STACK.map((g, i) => (
          <Reveal key={g.group} delay={0.06 * i}>
            <h3 className="font-mono text-sm text-accent">{g.group}</h3>
            <ul className="mt-4 space-y-2 text-lg">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
