import { bio, skills, stats } from '../data/about'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-28 sm:px-10">
      <SectionHeading eyebrow="about-me" title="About" />

      <div className="grid gap-12 sm:grid-cols-[13rem_1fr] sm:gap-16">
        <Reveal>
          <img
            src="/avatar.jpg"
            alt="Portrait of Christian Hong"
            width={200}
            height={200}
            loading="lazy"
            className="w-40 rounded-2xl border border-border sm:w-full"
          />

          <dl className="mt-8 hidden grid-cols-1 gap-5 sm:grid">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-faint">
                  {stat.label}
                </dt>
                <dd className="font-display text-2xl font-semibold text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div>
          {bio && (
            <Reveal>
              <p className="text-balance text-lg leading-relaxed text-ink-muted">{bio}</p>
            </Reveal>
          )}

          {/* Stats row shown inline on mobile, since the sidebar list is desktop-only */}
          <Reveal delay={0.1} className="mt-8 flex gap-8 sm:hidden">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">
                  {stat.label}
                </p>
                <p className="font-display text-xl font-semibold text-ink">{stat.value}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <h3 className="font-mono text-sm uppercase tracking-wider text-ink-faint">
              Stack &amp; tools
            </h3>
            <ul className="mt-4 space-y-4">
              {skills.map((skill) => (
                <li key={skill.name}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-ink">{skill.name}</span>
                    <span className="font-mono text-xs text-ink-faint">{skill.level}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuetext={skill.level}
                    className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface"
                  >
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${skill.value}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
