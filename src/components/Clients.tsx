import { ArrowUpRight } from '@phosphor-icons/react'
import { CLIENTS, CONTACT, img } from '../data'
import { Reveal } from './Reveal'

export function Clients() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal className="max-w-[60ch]">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Proyectos para clientes</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Sitios en producción hechos con Genesis Code Studio. El código es de cada cliente; acá muestro el
            resultado.
          </p>
        </Reveal>

        {/* Filas: miniatura, texto y stack. En mobile la miniatura va arriba. */}
        <ul className="mt-12">
          {CLIENTS.map((c, i) => (
            <li key={c.title} className={i > 0 ? 'border-t border-line' : ''}>
              <Reveal delay={0.05 * i}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-5 rounded-2xl py-6 transition-colors sm:grid-cols-[220px_1fr_auto] sm:items-center sm:gap-8 sm:px-4 sm:hover:bg-surface-2"
                >
                  <img
                    {...img(c.image)}
                    sizes="(min-width: 640px) 220px, 100vw"
                    alt={`Captura de ${c.title}`}
                    width={720}
                    height={346}
                    loading="lazy"
                    className="aspect-[720/346] w-full rounded-xl border border-line object-cover object-top"
                  />
                  <div>
                    <p className="text-sm text-muted">{c.kind}</p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-2 max-w-[56ch] leading-relaxed text-muted">{c.description}</p>
                    <p className="mt-3 font-mono text-xs text-muted">{c.stack.join(', ')}</p>
                  </div>
                  <ArrowUpRight
                    size={24}
                    weight="bold"
                    className="hidden text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent sm:block"
                    aria-hidden
                  />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <a
            href={CONTACT.studio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            Más trabajos y demos en genesiscodestudio.com
            <ArrowUpRight size={18} weight="bold" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
