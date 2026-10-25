import { EnvelopeSimple, GithubLogo, Globe, InstagramLogo } from '@phosphor-icons/react'
import { CONTACT } from '../data'
import { Reveal } from './Reveal'

const LINKS = [
  { href: CONTACT.instagram, label: '@lauty._.cuello', icon: InstagramLogo },
  { href: CONTACT.studioInstagram, label: '@genesiscodestudio', icon: InstagramLogo },
  { href: CONTACT.studio, label: 'genesiscodestudio.com', icon: Globe },
  { href: CONTACT.github, label: 'GitHub', icon: GithubLogo },
]

export function Contact() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal>
          <h2 className="max-w-[18ch] text-4xl leading-[1.05] font-semibold tracking-tighter sm:text-5xl lg:text-6xl">
            ¿Tenés un proyecto en mente?
          </h2>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-muted">
            Contame qué necesitás y te respondo con una propuesta.
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-lg font-semibold text-on-gold transition-transform active:scale-[0.98]"
          >
            <EnvelopeSimple size={20} weight="bold" aria-hidden />
            Escribime
          </a>
          <p className="mt-4 font-mono text-sm text-muted">{CONTACT.email}</p>
        </Reveal>

        <ul className="mt-14 flex flex-wrap gap-3">
          {LINKS.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-gold/60 hover:text-accent"
              >
                <Icon size={18} weight="bold" aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>© {YEAR} Lautaro Cuello</p>
        <p>Hecho con React, TypeScript y Tailwind CSS.</p>
      </div>
    </footer>
  )
}
