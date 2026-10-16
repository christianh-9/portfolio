import { Briefcase, Code2 } from 'lucide-react'

const socials = [
  { label: 'GitHub', href: 'https://github.com/christianh-9', icon: Code2 },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/christianh9/', icon: Briefcase },
]

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} Christian Hong.
        </p>
        <ul className="flex gap-5">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
              >
                <Icon size={15} aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
