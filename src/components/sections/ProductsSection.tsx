import { motion } from 'framer-motion'
import { MessageCircle, Search, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/useCart'
import { categories, products } from '../../data/siteData'
import type { ProductCategory } from '../../types'
import { createProductMessage, formatCurrency } from '../../utils/formatters'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type ProductFilter = 'todos' | ProductCategory

export function ProductsSection() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ProductFilter>('todos')
  const { addItem, openCart } = useCart()

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'todos' || product.category === selectedCategory

    const searchValue = search.trim().toLowerCase()
    const matchesSearch =
      searchValue.length === 0 ||
      `${product.name} ${product.brand} ${product.description} ${product.tag}`
        .toLowerCase()
        .includes(searchValue)

    return matchesCategory && matchesSearch
  })

  function handleAddToCart(productId: string) {
    const product = products.find((item) => item.id === productId)

    if (!product) {
      return
    }

    addItem(product)
    openCart()
  }

  return (
    <section id="produtos" className="py-14 scroll-mt-24 sm:py-24">
      <div id="eletricas" className="relative -top-24" aria-hidden="true" />
      <div id="pecas" className="relative -top-24" aria-hidden="true" />

      <div className="section-shell">
        <SectionHeading
          eyebrow="Produtos em destaque"
          title="Busca rápida, filtro por categoria e contato direto para vender sem fricção"
          description="O catálogo foi desenhado para facilitar a descoberta dos produtos mais relevantes e transformar interesse em conversa pelo WhatsApp."
        />

        <Reveal className="section-card p-4 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por bike, marca, elétrica, peça ou acessório"
                className="surface-input pl-12"
                aria-label="Buscar produtos"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('todos')}
                className={`filter-chip ${
                  selectedCategory === 'todos'
                    ? 'border-energy bg-energy text-white'
                    : 'border-white/10 bg-white/[0.04]'
                }`}
              >
                Todos
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`filter-chip ${
                    selectedCategory === category.id
                      ? 'border-energy bg-energy text-white'
                      : 'border-white/10 bg-white/[0.04]'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-sm text-white/55">
            {filteredProducts.length} produto(s) encontrado(s)
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3 sm:mt-8 sm:gap-5">
          {filteredProducts.map((product, index) => {
            const usesStudioFrame =
              product.category === 'pecas' || product.id === 'oggi-eletrica-82-2026'

            return (
              <Reveal key={product.id} delay={index * 0.05}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="section-card group h-full overflow-hidden"
                >
                  <div
                    className={`relative h-64 overflow-hidden ${
                      usesStudioFrame
                        ? 'bg-gradient-to-br from-zinc-100 via-white to-stone-200'
                        : ''
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`h-full w-full transition duration-700 ${
                        usesStudioFrame
                          ? 'object-contain p-4 group-hover:scale-[1.03] sm:p-5'
                          : 'object-cover group-hover:scale-105'
                      }`}
                    />
                    {usesStudioFrame ? (
                      <div className="absolute inset-x-7 bottom-4 h-10 rounded-full bg-black/30 blur-2xl sm:bottom-5 sm:h-12" />
                    ) : null}
                    <div
                      className={`absolute inset-0 ${
                        usesStudioFrame
                          ? 'bg-gradient-to-t from-graphite/50 via-graphite/8 to-transparent'
                          : 'bg-gradient-to-t from-graphite via-transparent to-transparent'
                      }`}
                    />
                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-energy sm:left-5 sm:top-5 sm:text-xs sm:tracking-[0.2em]">
                      {product.tag}
                    </div>
                  </div>

                  <div className="p-4 sm:p-6">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-cycling sm:text-xs sm:tracking-[0.28em]">
                      {product.brand}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white sm:mt-3 sm:text-2xl">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/65 sm:mt-3 sm:leading-7">
                      {product.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                      {product.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/65"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-4 sm:mt-6">
                      <div>
                        {product.oldPrice ? (
                          <p className="text-sm text-white/35 line-through">
                            {formatCurrency(product.oldPrice)}
                          </p>
                        ) : null}
                        <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                          {formatCurrency(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-energy/40 hover:text-energy"
                        aria-label={`Adicionar ${product.name} ao carrinho`}
                      >
                        <ShoppingBag className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:flex">
                      <a
                        href={createProductMessage(product)}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-primary flex-1"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Comprar via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                        className="cta-secondary flex-1"
                      >
                        Adicionar ao carrinho
                      </button>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <Reveal className="section-card mt-6 p-10 text-center">
            <p className="font-display text-2xl font-semibold text-white">
              Nenhum produto encontrado para esse filtro.
            </p>
            <p className="mt-3 text-sm text-white/60">
              Ajuste a busca ou selecione outra categoria para explorar mais opções.
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}