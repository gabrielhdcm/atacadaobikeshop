import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignmentClass =
    align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left'

  return (
    <Reveal className={`mb-6 flex max-w-3xl flex-col sm:mb-10 ${alignmentClass}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 font-display text-[1.9rem] font-bold leading-[1.05] text-white sm:mt-5 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:mt-4 sm:text-lg sm:leading-7">
        {description}
      </p>
    </Reveal>
  )
}