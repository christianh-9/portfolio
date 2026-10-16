import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { PointerEvent } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const NAME = 'Christian Hong'

export function Hero() {
  const reducedMotion = useReducedMotion()
  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)
  const springX = useSpring(glowX, { stiffness: 60, damping: 20 })
  const springY = useSpring(glowY, { stiffness: 60, damping: 20 })

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width - 0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5
    glowX.set(relX * 60)
    glowY.set(relY * 60)
  }

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-dvh flex-col items-start justify-center overflow-hidden px-6 sm:px-10"
    >
      {/* Ambient amber glow, follows the pointer within a small range */}
      <motion.div
        aria-hidden
        style={{ x: springX, y: springY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[110px]"
      />
      {/* Faint scanlines, scoped to the hero only to keep the terminal cue restrained */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--color-ink) 0px, var(--color-ink) 1px, transparent 1px, transparent 3px)',
        }}
      />

      <div className="relative mx-auto w-full max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm text-ink-faint sm:text-base"
        >
          visitor@portfolio:~$ whoami
        </motion.p>

        <div className="mt-3 flex flex-wrap items-center gap-5 sm:gap-7">
          <h1 className="text-balance text-6xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl">
            {NAME.split(' ').map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mr-4 inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.img
            src="/avatar.jpg"
            alt="Portrait of Christian Hong"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-16 w-16 shrink-0 rounded-full border border-border object-cover sm:h-20 sm:w-20 md:h-24 md:w-24"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 font-mono text-sm text-ink-faint sm:text-base"
        >
          $ cat role.txt
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mt-2 max-w-xl text-balance text-lg text-ink-muted sm:text-xl"
        >
          Aspiring software engineer who loves building useful applications and
          learning something new with every project.
          <span
            aria-hidden
            className="ml-1 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.15em] animate-pulse bg-accent align-middle"
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6"
        >
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-accent-ink transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            View My Work
          </a>
          <a
            href="#resume"
            className="font-mono text-sm text-ink-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-ink"
          >
            or view résumé →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
