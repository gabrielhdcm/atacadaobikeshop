import {
  Award,
  Banknote,
  ShieldCheck,
  Truck,
  type LucideIcon,
  Users,
  Wrench,
} from 'lucide-react'
import { advantages } from '../../data/siteData'
import type { AdvantageIcon } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const iconMap: Record<AdvantageIcon, LucideIcon> = {
  qualidade: ShieldCheck,
  preco: Banknote,
  tradicao: Award,
  entrega: Truck,
  montagem: Wrench,
  atendimento: Users,
}

export function ReasonsSection() {
  return (
    <section className="py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Por que escolher"
          title="Credenciais claras para transformar visita em confiança"
          description="O site reforça os argumentos certos para a compra: tradição, preço justo, entrega local, montagem gratuita e atendimento com conhecimento real do segmento."
          align="center"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {advantages.map((advantage, index) => {
            const Icon = iconMap[advantage.icon]

            return (
              <Reveal key={advantage.title} delay={index * 0.05}>
                <div className="section-card h-full p-4 sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.06] text-energy sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white sm:mt-5 sm:text-2xl">
                    {advantage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-white/65 sm:mt-3 sm:text-sm sm:leading-7">
                    {advantage.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}