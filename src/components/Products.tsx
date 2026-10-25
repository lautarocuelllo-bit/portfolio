import { ArrowUpRight, LockSimple } from '@phosphor-icons/react'
import { PRODUCTS, img, type Project } from '../data'
import { Reveal } from './Reveal'

function ProductCard({ project, featured }: { project: Project; featured?: boolean }) {
  // El destacado va a lo ancho: captura a la izquierda y texto a la derecha en desktop, apilado en mobile.
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-gold/60 ${
        featured ? 'lg:grid lg:grid-cols-[1.45fr_1fr]' : ''
      }`}
    >
      <div
        className={`overflow-hidden border-b border-line bg-surface-2 ${featured ? 'lg:border-r lg:border-b-0' : ''}`}
      >
        <img
          {...img(project.image)}
          sizes={featured ? '(min-width: 1024px) 640px, 100vw' : '(min-width: 1024px) 540px, 100vw'}
          alt={`Captura de ${project.title}`}
          width={720}
          height={346}
          loading="lazy"
          className={`aspect-[720/346] w-full object-cover object-top-left transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            featured ? 'lg:h-full' : ''
          }`}
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'p-6 sm:p-8 lg:justify-center' : 'p-6'}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className={`font-semibold tracking-tight ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-accent">{project.status}</p>
          </div>
          <ArrowUpRight
            size={22}
            weight="bold"
            className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden
          />
        </div>
        <p className={`mt-3 leading-relaxed text-muted ${featured ? 'text-lg' : ''}`}>{project.description}</p>
        <ul className={`flex flex-wrap gap-2 pt-5 ${featured ? '' : 'mt-auto'}`}>
          {project.stack.map((s) => (
            <li key={s} className="rounded-full bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </a>
  )
}

export function Products() {
  const [main, ...rest] = PRODUCTS
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-[60ch]">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Productos propios</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Apps que desarrollo junto a Juan David. Se pueden probar en vivo.
        </p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
          <LockSimple size={16} weight="bold" className="text-accent" aria-hidden />
          El código es privado: no son de código abierto.
        </p>
      </Reveal>

      {/* Desktop: el producto principal a lo ancho y los otros dos debajo, lado a lado. Mobile: una columna. */}
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <Reveal className="md:col-span-2">
          <ProductCard project={main} featured />
        </Reveal>
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={0.08 * (i + 1)} className="h-full">
            <ProductCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
