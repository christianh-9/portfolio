import { motion } from 'framer-motion'
import { sections } from '../data/sections'
import { useActiveSection } from '../hooks/useActiveSection'

export function Nav() {
  const activeId = useActiveSection(sections.map((section) => section.id))

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-50 -translate-y-16 rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-accent-ink transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Section navigation"
          className="flex items-center gap-1 rounded-full border border-border bg-bg/70 p-1.5 backdrop-blur-md shadow-[0_0_0_1px_rgba(0,0,0,0.4)]"
        >
          {sections.map((section) => {
            const isActive = section.id === activeId
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                className="relative rounded-full px-3 py-1.5 font-mono text-xs xs:text-sm transition-colors sm:px-4"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-surface-hover ring-1 ring-border-strong"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 ${isActive ? 'text-accent' : 'text-ink-muted hover:text-ink'}`}
                >
                  {section.label}
                </span>
              </a>
            )
          })}
        </nav>
      </header>
    </>
  )
}
