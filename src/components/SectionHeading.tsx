interface SectionHeadingProps {
  eyebrow: string
  title: string
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="font-mono text-sm text-accent">// {eyebrow}</p>
      <h2 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h2>
    </div>
  )
}
