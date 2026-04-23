import { useState } from 'react'
import { brands } from '../../data/siteData'
import type { Brand } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function BrandWordmark({ brand }: { brand: Brand }) {
  const [showFallback, setShowFallback] = useState(!brand.logo)

  return (
    <div className="flex h-12 w-full items-center justify-center rounded-2xl bg-white px-3 py-2 shadow-lg shadow-black/20 sm:h-16 sm:min-w-[112px] sm:px-4 sm:py-3">
      {!showFallback && brand.logo ? (
        <img
          src={brand.logo}
          alt={`Logo da marca ${brand.name}`}
          className="h-full w-full object-contain"
          loading="lazy"
          onError={() => setShowFallback(true)}
        />
      ) : (
        <span className="font-display text-base font-extrabold uppercase tracking-[0.12em] text-graphite sm:text-lg">
          {brand.name}
        </span>
      )}
    </div>
  )
}

export function BrandsSection() {
  return (
    <section className="py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Marcas"
          title="Parceiros e marcas que reforçam autoridade na vitrine"
          description="A seção de marcas ajuda a comunicar confiança rapidamente e dá mais força para a loja vender desde bicicletas OGGI até componentes e acessórios reconhecidos pelo mercado."
          align="center"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {brands.map((brand, index) => (
            <Reveal key={brand.name} delay={index * 0.05}>
              <div className="section-card flex h-full flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
                <BrandWordmark brand={brand} />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-white sm:text-2xl">{brand.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/65 sm:text-sm sm:leading-6">{brand.subtitle}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}