import { CONTACT } from '../data'
import { Reveal } from './Reveal'

const FACTS = [
  { label: 'Base', value: 'Mendoza, Argentina' },
  { label: 'Estudio', value: 'Genesis Code Studio', href: CONTACT.studio },
  { label: 'Enfoque', value: 'Frontend web y mobile' },
  { label: 'En producción', value: 'Genesis Stock y sitios de clientes' },
]

export function About() {
  return (
    <section id="sobre-mi" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Sobre mí</h2>
          <div className="mt-6 max-w-[60ch] space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Soy desarrollador frontend en Mendoza, Argentina. Fundé{' '}
              <span className="text-text">Genesis Code Studio</span> para que comercios y emprendedores tengan
              herramientas digitales que usen todos los días: sitios, tiendas y sistemas de gestión.
            </p>
            <p>
              Me enfoco en la parte que la gente toca. Que cada pantalla se entienda a la primera, que cargue rápido y
              que funcione igual de bien en el celular que en la computadora.
            </p>
          </div>
        </Reveal>
        {/* Datos rápidos. En mobile quedan debajo del texto. */}
        <Reveal delay={0.1} className="lg:self-end">
          <dl className="space-y-6 border-l-2 border-gold/60 pl-6">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-sm text-accent">{f.label}</dt>
                <dd className="mt-1 text-lg">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
