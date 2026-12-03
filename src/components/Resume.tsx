import { Download } from 'lucide-react'
import { education, experience, resumePdfUrl } from '../data/resume'
import type { ResumeEntry } from '../data/resume'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-4xl px-6 py-28 sm:px-10">
      <SectionHeading eyebrow="resume" title="Resume" />

      <Reveal className="flex flex-wrap items-center gap-4">
        <a
          href={resumePdfUrl}
          download
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-accent-ink transition-transform hover:scale-[1.03] active:scale-[0.97]"
        >
          <Download size={16} aria-hidden />
          Download Résumé (PDF)
        </a>
      </Reveal>

      <div className="mt-14 grid gap-14 sm:grid-cols-2">
        {experience.length > 0 && (
          <Reveal delay={0.1}>
            <Timeline heading="Experience" entries={experience} />
          </Reveal>
        )}
        <Reveal delay={0.15}>
          <Timeline heading="Education" entries={education} />
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mt-16 hidden sm:block">
        <h3 className="font-mono text-sm uppercase tracking-wider text-ink-faint">Preview</h3>
        <div className="mt-4 overflow-hidden rounded-lg border border-border">
          <iframe
            src={resumePdfUrl}
            title="Résumé preview"
            className="h-[500px] w-full bg-surface"
          />
        </div>
      </Reveal>
    </section>
  )
}

function Timeline({ heading, entries }: { heading: string; entries: ResumeEntry[] }) {
  return (
    <div>
      <h3 className="font-mono text-sm uppercase tracking-wider text-ink-faint">{heading}</h3>
      <ol className="mt-5 space-y-8 border-l border-border pl-6">
        {entries.map((entry) => (
          <li key={entry.id} className="relative">
            <span
              aria-hidden
              className="absolute -left-[1.9rem] top-1.5 h-2 w-2 rounded-full bg-accent"
            />
            <p className="font-mono text-xs text-ink-faint">{entry.range}</p>
            <p className="mt-1 font-medium text-ink">{entry.title}</p>
            <p className="text-sm text-ink-muted">{entry.org}</p>
            {entry.description && (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{entry.description}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
