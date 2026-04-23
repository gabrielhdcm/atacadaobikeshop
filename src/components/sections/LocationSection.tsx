import { Clock3, MapPin, MessageCircle, Navigation, PhoneCall } from 'lucide-react'
import {
  contactInfo,
  googleMapsEmbedUrl,
  googleMapsSearchUrl,
  whatsappBaseUrl,
} from '../../data/siteData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function LocationSection() {
  return (
    <section className="py-14 sm:py-24">
      <div className="section-shell grid gap-6 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Localização"
            title="Endereço, rota e atendimento rápido para quem quer resolver a compra hoje"
            description="A seção de localização entrega contexto local, facilita a ida até a loja e abre um caminho rápido para contato digital ou visita presencial."
          />

          <Reveal className="section-card space-y-4 p-5 sm:space-y-5 sm:p-6">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 text-energy" />
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Endereço</p>
                <p className="mt-2 text-sm leading-7 text-white/75">{contactInfo.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <PhoneCall className="mt-1 h-5 w-5 text-cycling" />
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Telefone e WhatsApp</p>
                <p className="mt-2 text-sm leading-7 text-white/75">{contactInfo.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock3 className="mt-1 h-5 w-5 text-energy" />
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Horário</p>
                <p className="mt-2 text-sm leading-7 text-white/75">{contactInfo.hours}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:flex">
              <a href={googleMapsSearchUrl} target="_blank" rel="noreferrer" className="cta-secondary flex-1">
                <Navigation className="h-4 w-4" />
                Abrir rota
              </a>
              <a href={whatsappBaseUrl} target="_blank" rel="noreferrer" className="cta-primary flex-1">
                <MessageCircle className="h-4 w-4" />
                Falar com a loja
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="section-card overflow-hidden p-2 sm:p-3">
            <div className="overflow-hidden rounded-[1.6rem]">
              <iframe
                title="Mapa da Atacadão Bike Shop"
                src={googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[260px] w-full sm:h-[420px]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}