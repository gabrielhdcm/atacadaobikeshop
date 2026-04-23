import { motion } from 'framer-motion'
import { Baby, BatteryCharging, Bike, ChevronRight, type LucideIcon, Settings2 } from 'lucide-react'
import { categories } from '../../data/siteData'
import type { CategoryIcon } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const iconMap: Record<CategoryIcon, LucideIcon> = {
  adultas: Bike,
  eletricas: BatteryCharging,
  infantis: Baby,
  pecas: Settings2,
}

export function CategoriesSection() {
  return (
    <section id="bicicletas" className="py-14 scroll-mt-24 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Categorias"
          title="Tudo o que a loja precisa mostrar para converter mais rápido"
          description="Uma vitrine digital pensada para destacar bikes adultas, elétricas, infantis e uma linha forte de peças e acessórios em um visual esportivo e premium."
          align="center"
        />

        <div className="mobile-snap-row sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon]
            const usesStudioFrame = category.image.startsWith('/')

            return (
              <Reveal key={category.id} delay={index * 0.06} className="mobile-snap-card">
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="section-card group h-full overflow-hidden"
                >
                  <div
                    className={`relative h-64 overflow-hidden sm:h-80 ${
                      usesStudioFrame ? 'bg-gradient-to-br from-zinc-100 via-white to-stone-200' : ''
                    }`}
                  >
                    <img
                      src={category.image}
                      alt={category.title}
                      className={`h-full w-full transition duration-700 ${
                        usesStudioFrame
                          ? 'object-contain px-4 pb-14 pt-5 group-hover:scale-[1.03] sm:px-6 sm:pb-20 sm:pt-6'
                          : 'object-cover group-hover:scale-105'
                      }`}
                    />
                    {usesStudioFrame ? (
                      <div className="absolute inset-x-8 bottom-5 h-10 rounded-full bg-black/35 blur-2xl sm:bottom-7 sm:h-12" />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-black/30 text-energy sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                      <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-cycling sm:mt-4 sm:text-xs sm:tracking-[0.28em]">
                        {category.badge}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-white sm:mt-3 sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-white/70 sm:mt-3 sm:text-sm sm:leading-7">
                        {category.description}
                      </p>
                      <a
                        href="#produtos"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-energy sm:mt-5"
                      >
                        Explorar catálogo
                        <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}