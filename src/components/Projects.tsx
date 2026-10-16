import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { allTags, projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const visible = useMemo(
    () => (activeTag ? projects.filter((project) => project.tags.includes(activeTag)) : projects),
    [activeTag],
  )

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-28 sm:px-10">
      <SectionHeading eyebrow="selected-work" title="Projects" />

      {projects.length === 0 && (
        <p className="font-mono text-sm text-ink-faint">Projects coming soon.</p>
      )}

      {projects.length > 0 && (
        <Reveal
          className="mb-10 flex flex-wrap gap-2"
          delay={0}
          role="group"
          aria-label="Filter projects by technology"
        >
          <FilterPill label="All" isActive={activeTag === null} onClick={() => setActiveTag(null)} />
          {allTags.map((tag) => (
            <FilterPill
              key={tag}
              label={tag}
              isActive={activeTag === tag}
              onClick={() => setActiveTag(tag)}
            />
          ))}
        </Reveal>
      )}

      <motion.div layout className="grid gap-6 sm:grid-cols-2">
        <AnimatePresence>
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {projects.length > 0 && visible.length === 0 && (
        <p className="py-16 text-center font-mono text-sm text-ink-faint">
          No projects tagged “{activeTag}” yet.
        </p>
      )}
    </section>
  )
}

interface FilterPillProps {
  label: string
  isActive: boolean
  onClick: () => void
}

function FilterPill({ label, isActive, onClick }: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
        isActive
          ? 'border-accent bg-accent text-accent-ink'
          : 'border-border text-ink-muted hover:border-border-strong hover:text-ink'
      }`}
    >
      {label}
    </button>
  )
}
