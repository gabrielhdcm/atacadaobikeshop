import { motion } from 'framer-motion'
import { ArrowRight, MapPin, MessageCircle, ShieldCheck, Zap } from 'lucide-react'
import {
  contactInfo,
  heroBackgroundImage,
  heroMetrics,
  whatsappBaseUrl,
} from '../../data/siteData'
import { Reveal } from '../ui/Reveal'

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[88svh] items-center overflow-hidden scroll-mt-24 pt-24 sm:min-h-screen sm:items-end sm:pt-28"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(17,17,17,0.86), rgba(17,17,17,0.45)), url(${heroBackgroundImage})`,
        }}
      />
      <div className="absolute inset-0 bg-hero-grid bg-[size:32px_32px] opacity-[0.08]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-graphite to-transparent" />

      <div className="section-shell relative z-10 pb-8 sm:pb-16">
        <div className="grid items-end gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div>
            <Reveal className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
              <ShieldCheck className="h-4 w-4 text-cycling" />
              Catálogo premium em Novo Horizonte-SP
            </Reveal>

            <Reveal className="mt-5 max-w-4xl sm:mt-6" delay={0.05}>
              <h1 className="font-display text-[2.6rem] font-extrabold leading-[0.95] text-white text-balance sm:text-6xl lg:text-7xl">
                Atacadão Bike Shop
              </h1>
            </Reveal>

            <Reveal className="mt-4 max-w-2xl sm:mt-5" delay={0.12}>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-energy sm:text-xl sm:tracking-[0.28em]">
                Bicicletas • Elétricas • Peças • Acessórios
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:mt-5 sm:text-lg sm:leading-8">
                Loja de bicicletas de {contactInfo.city} com curadoria esportiva, atendimento
                próximo e o melhor ritmo de compra para quem quer pedalar com qualidade.
              </p>
            </Reveal>

            <Reveal className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex" delay={0.2}>
              <a href="#produtos" className="cta-primary w-full sm:w-auto">
                Ver Catálogo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Chamar no WhatsApp
              </a>
            </Reveal>

            <Reveal className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3" delay={0.26}>
              <span className="metric-pill">
                <MapPin className="h-4 w-4 text-cycling" />
                Novo Horizonte-SP
              </span>
              <span className="metric-pill">
                <Zap className="h-4 w-4 text-energy" />
                Bikes elétricas em destaque
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="section-card overflow-hidden p-4 sm:p-6"
            >
              <div className="rounded-[1.25rem] border border-white/10 bg-black/30 p-4 sm:rounded-[1.6rem] sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-energy sm:text-sm sm:tracking-[0.28em]">
                  Loja em movimento
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-white sm:mt-3 sm:text-3xl">
                  Mais de 30 anos pedalando com você
                </h2>
                <p className="mt-3 text-xs leading-6 text-white/65 sm:mt-4 sm:text-sm sm:leading-7">
                  Revendedora OGGI, atendimento
                  direto do Celsinho para indicar a bike certa, a peça certa e a melhor condição.
                </p>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
                {heroMetrics.map((metric, index) => (
                  <div
                    key={metric.label}
                    className="rounded-[1rem] border border-white/10 bg-white/[0.04] p-3 sm:rounded-[1.4rem] sm:p-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/45 sm:text-xs sm:tracking-[0.24em]">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-display text-base font-bold text-white sm:text-xl">
                      {metric.value}
                    </p>
                    <div className="mt-3 h-1.5 rounded-full bg-white/10 sm:mt-4">
                      <div
                        className="h-1.5 rounded-full bg-gradient-to-r from-energy to-cycling"
                        style={{ width: `${68 + index * 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}