import { motion } from 'framer-motion'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-lg border border-border bg-surface p-6 transition-colors hover:border-border-strong"
    >
      {/* Corner brackets — a quiet "selected" frame instead of a full glow border */}
      <span
        aria-hidden
        className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <h3 className="text-xl font-semibold text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-border px-2 py-0.5 font-mono text-xs text-ink-faint"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-5">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
          >
            <ExternalLink size={14} aria-hidden />
            Live site
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
          >
            <FolderGit2 size={14} aria-hidden />
            Repo
          </a>
        )}
      </div>
    </motion.article>
  )
}
