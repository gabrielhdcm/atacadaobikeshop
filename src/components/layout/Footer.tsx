import { Instagram, MapPin, MessageCircle, PhoneCall } from 'lucide-react'
import {
  contactInfo,
  googleMapsSearchUrl,
  instagramUrl,
  navItems,
  whatsappBaseUrl,
} from '../../data/siteData'
import { Logo } from '../ui/Logo'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contato" className="border-t border-white/10 bg-black/40 py-12 scroll-mt-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-6">
          <Logo />
          <p className="max-w-xl text-sm leading-7 text-white/65">
            Bicicletas, peças e acessórios com o melhor preço da região. Atendimento
            próximo, catálogo moderno e presença forte para acelerar vendas e relacionamento.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-white/70">
            <a href={whatsappBaseUrl} target="_blank" rel="noreferrer" className="cta-primary">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="cta-secondary">
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-energy">
            Navegação
          </p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-sm text-white/70">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-energy">
            Contato
          </p>
          <p className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 text-cycling" />
            <span>{contactInfo.address}</span>
          </p>
          <p className="flex items-center gap-3">
            <PhoneCall className="h-4 w-4 text-cycling" />
            <span>{contactInfo.phone}</span>
          </p>
          <a
            href={googleMapsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex text-white transition hover:text-energy"
          >
            Ver rota no Google Maps
          </a>
        </div>
      </div>

      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.2em] text-white/45">
        © {currentYear} GABRIEL HENRIQUE DA CRUZ MACHADO - WEB DEVELOPER. Todos os direitos reservados.
      </div>
    </footer>
  )
}