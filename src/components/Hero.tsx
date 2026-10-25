import { ArrowDown } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { CONTACT, img } from '../data'

const EASE = [0.16, 1, 0.3, 1] as const

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
})

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 md:pt-20 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:pt-16"
    >
      <div>
        <motion.p {...enter(0)} className="font-mono text-sm text-accent">
          Frontend Developer
        </motion.p>
        <motion.h1
          {...enter(0.08)}
          className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-balance sm:text-5xl lg:text-6xl"
        >
          Interfaces web y mobile, rápidas y bien hechas.
        </motion.h1>
        <motion.p {...enter(0.16)} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
          Trabajo con React, TypeScript y Tailwind. Construyo productos propios y sitios para negocios desde Genesis
          Code Studio.
        </motion.p>
        <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-on-gold transition-transform active:scale-[0.98]"
          >
            Ver proyectos
            <ArrowDown size={18} weight="bold" />
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="rounded-full border border-line px-6 py-3 font-semibold transition-colors hover:bg-surface-2 active:scale-[0.98]"
          >
            Escribime
          </a>
        </motion.div>
      </div>

      {/* Desktop: dos capturas superpuestas. Mobile: solo Pronto, porque Genesis Stock abre la sección siguiente. */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE }}
        className="relative lg:pb-16"
      >
        <img
          {...img('stock')}
          sizes="(min-width: 1024px) 560px, 100vw"
          alt="Panel de Genesis Stock con ventas del día y stock crítico"
          width={720}
          height={346}
          fetchPriority="high"
          className="hidden w-full rounded-2xl border border-line shadow-2xl shadow-black/20 lg:block"
        />
        <img
          {...img('pronto')}
          sizes="(min-width: 1024px) 320px, 100vw"
          alt="Pantalla de inicio de Pronto, app de delivery"
          width={720}
          height={346}
          className="w-full rounded-2xl border border-line shadow-2xl shadow-black/30 lg:absolute lg:-bottom-2 lg:-left-8 lg:w-[58%]"
        />
      </motion.div>
    </section>
  )
}
