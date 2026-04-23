import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useCart } from '../../context/useCart'
import { products, promotions } from '../../data/siteData'
import { createProductMessage, formatCurrency } from '../../utils/formatters'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function PromotionsSection() {
  const { addItem, openCart } = useCart()

  return (
    <section className="py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Promoções do momento"
          title="Destaques em laranja para puxar urgência e acelerar o fechamento"
          description="A linguagem visual reforça oportunidade e deixa a condição promocional clara para quem está pronto para pedir orçamento imediatamente."
        />

        <div className="mobile-snap-row sm:grid-cols-2 lg:grid-cols-3">
          {promotions.map((promotion, index) => {
            const product = products.find((item) => item.id === promotion.productId)

            if (!product) {
              return null
            }

            return (
              <Reveal key={promotion.productId} delay={index * 0.06} className="mobile-snap-card">
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#ff6200] via-[#ff6f12] to-[#ff8d3e] p-[1px] shadow-glow"
                >
                  <div className="flex h-full flex-col rounded-[calc(2rem-1px)] bg-[#1b120d] p-5 sm:p-6">
                    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.28em]">
                        <Sparkles className="h-4 w-4" />
                        {promotion.headline}
                      </span>
                      <span className="text-xs font-semibold text-white/70 sm:text-sm">{promotion.kicker}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white sm:mt-5 sm:text-3xl">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/75 sm:mt-3 sm:leading-7">{promotion.description}</p>

                    <div className="mt-4 rounded-[1.25rem] border border-white/10 bg-black/20 p-4 sm:mt-6 sm:rounded-[1.4rem]">
                      <p className="text-sm text-white/40 line-through">
                        {product.oldPrice ? formatCurrency(product.oldPrice) : 'Condição especial'}
                      </p>
                      <p className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                        {formatCurrency(product.price)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-1 flex-col justify-end gap-3 sm:mt-6">
                      <a
                        href={createProductMessage(product)}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-primary w-full bg-white text-graphite hover:bg-ivory"
                      >
                        Pedir oferta no WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          addItem(product)
                          openCart()
                        }}
                        className="cta-secondary w-full border-white/20 bg-white/10 hover:border-white/35"
                      >
                        Adicionar promoção ao carrinho
                      </button>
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