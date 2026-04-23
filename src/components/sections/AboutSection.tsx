import { BadgeCheck, Store } from 'lucide-react'
import { aboutImage, contactInfo } from '../../data/siteData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function AboutSection() {
  return (
    <section id="sobre" className="py-14 scroll-mt-24 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Sobre nós"
              title="Uma loja tradicional com fachada nova, ritmo moderno e atendimento próximo"
              description="Fundada em 1994, a Atacadão Bike Shop construiu reputação em Novo Horizonte-SP combinando preço forte, atendimento consultivo e curadoria de bikes, elétricas, peças e acessórios."
            />

            <Reveal className="space-y-4 text-sm leading-6 text-white/70 sm:text-base sm:leading-8">
              <p>
                A loja é revendedora OGGI, atende diferentes perfis de ciclistas e segue evoluindo com
                uma nova fachada moderna assinada pela Todos por Borema, reforçando presença e
                credibilidade para quem entra na loja ou conhece a marca pela internet.
              </p>
              <p>
                No balcão e no atendimento digital, o {contactInfo.attendant} conduz a experiência com
                proximidade, recomendando desde a primeira bike até upgrades de transmissão,
                capacetes e acessórios.
              </p>
            </Reveal>

            <Reveal className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4" delay={0.08}>
              <div className="section-card p-4 sm:p-5">
                <Store className="h-5 w-5 text-energy sm:h-6 sm:w-6" />
                <h3 className="mt-3 font-display text-base font-semibold text-white sm:mt-4 sm:text-xl">
                  Loja referência
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/65 sm:text-sm sm:leading-7">
                  Visual renovado, vitrine forte e presença profissional para gerar confiança desde o
                  primeiro contato.
                </p>
              </div>
              <div className="section-card p-4 sm:p-5">
                <BadgeCheck className="h-5 w-5 text-cycling sm:h-6 sm:w-6" />
                <h3 className="mt-3 font-display text-base font-semibold text-white sm:mt-4 sm:text-xl">
                  Atendimento humano
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/65 sm:text-sm sm:leading-7">
                  Indicação certa, conversa direta e apoio consultivo para alinhar o produto ao perfil
                  de cada cliente.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="section-card overflow-hidden p-2 sm:p-3">
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img
                  src={aboutImage}
                  alt="Interior moderno de loja de bicicletas como referência visual para a Atacadão Bike Shop"
                  className="h-72 w-full object-cover sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <span className="eyebrow">Nova fase</span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:mt-4 sm:text-3xl">
                    Loja pronta para vender forte no digital e no presencial
                  </h3>
                  <p className="mt-3 max-w-xl text-xs leading-6 text-white/70 sm:mt-4 sm:text-sm sm:leading-7">
                    Placeholder de fachada e interior para apresentação visual. O layout já está pronto
                    para receber fotos oficiais da loja e dos produtos reais.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}