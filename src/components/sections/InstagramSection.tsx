import { motion } from 'framer-motion'
import { Heart, Instagram } from 'lucide-react'
import { instagramPosts, instagramUrl } from '../../data/siteData'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function InstagramSection() {
  return (
    <section className="py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Instagram"
          title="Feed visual para manter a loja em movimento também nas redes"
          description="O grid de posts ajuda a fortalecer prova social, renovar o catálogo visualmente e convidar o público a seguir o perfil oficial da loja."
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-3 sm:mb-8 sm:rounded-[1.6rem] sm:px-5 sm:py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Perfil oficial</p>
            <p className="mt-1 font-display text-xl font-bold text-white sm:mt-2 sm:text-2xl">@atacadaobikeshop</p>
          </div>
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="cta-secondary">
            <Instagram className="h-4 w-4" />
            Acompanhar no Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
          {instagramPosts.map((post, index) => {
            const usesStudioFrame = post.image.startsWith('/')

            return (
              <Reveal key={post.id} delay={index * 0.04}>
                <motion.a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="section-card group block overflow-hidden"
                >
                  <div
                    className={`relative h-40 overflow-hidden sm:h-72 ${
                      usesStudioFrame ? 'bg-gradient-to-b from-white via-zinc-50 to-zinc-200' : ''
                    }`}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className={`h-full w-full transition duration-700 ${
                        usesStudioFrame
                          ? 'relative z-0 object-contain p-3 group-hover:scale-[1.02] sm:p-4'
                          : 'object-cover group-hover:scale-105'
                      }`}
                    />
                    {usesStudioFrame ? (
                      <div className="absolute inset-0 z-10">
                        <div className="absolute inset-x-8 bottom-3 h-8 rounded-full bg-black/12 blur-2xl sm:bottom-5 sm:h-10" />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-graphite/95 via-graphite/45 to-transparent sm:h-32" />
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
                    )}
                    <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-white/75 sm:left-5 sm:top-5 sm:gap-2 sm:px-3 sm:text-xs sm:tracking-[0.18em]">
                      <Instagram className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      Feed
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-white/65 sm:mt-3 sm:text-sm sm:leading-7">
                      {post.caption}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-[11px] text-white/55 sm:mt-5 sm:text-sm">
                      <span className="inline-flex items-center gap-2">
                        <Heart className="h-4 w-4 text-energy" />
                        {post.likes}
                      </span>
                      <span>Ver postagem</span>
                    </div>
                  </div>
                </motion.a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
