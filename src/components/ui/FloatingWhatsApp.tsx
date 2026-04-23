import { MessageCircle } from 'lucide-react'
import { whatsappBaseUrl } from '../../data/siteData'

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappBaseUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-4 z-40 inline-flex items-center gap-3 rounded-full bg-energy px-5 py-3 text-sm font-semibold text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:bg-[#ff7a24] sm:bottom-6 sm:right-6"
      aria-label="Falar no WhatsApp"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="hidden sm:inline">Fale no WhatsApp</span>
    </a>
  )
}