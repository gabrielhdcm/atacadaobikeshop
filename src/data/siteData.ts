import type {
  Advantage,
  Brand,
  Category,
  ContactInfo,
  HeroMetric,
  InstagramPost,
  NavItem,
  Product,
  Promotion,
} from '../types'

export const whatsappNumber = '5517981293699'
export const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`
export const instagramUrl = 'https://www.instagram.com/atacadaobikeshop/'

export const heroBackgroundImage =
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1600&q=80'

export const aboutImage =
  'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1200&q=80'

export const navItems: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Bicicletas', href: '#bicicletas' },
  { label: 'Elétricas', href: '#eletricas' },
  { label: 'Peças & Acessórios', href: '#pecas' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export const heroMetrics: HeroMetric[] = [
  { label: 'Fundada em', value: '1994' },
  { label: 'Especialidade', value: 'Bikes e elétricas' },
  { label: 'Atendimento', value: 'Celsinho' },
]

export const categories: Category[] = [
  {
    id: 'adultas',
    title: 'Bicicletas Adultas',
    description:
      'MTBs, urbanas e modelos aro 29 com quadro em alumínio para pedais diários e trilhas leves.',
    image: '/7-3-verde-2024-scaled-1.jpg',
    badge: 'Performance e conforto',
    icon: 'adultas',
  },
  {
    id: 'eletricas',
    title: 'Bicicletas Elétricas',
    description:
      'Mobilidade moderna com autonomia, assistência inteligente e visual premium para a cidade.',
    image: '/OGGI Elétrica 8.2 2026.png',
    badge: 'Mobilidade de alto nível',
    icon: 'eletricas',
  },
  {
    id: 'infantis',
    title: 'Bicicletas Infantis',
    description:
      'Modelos seguros e divertidos para iniciar novos ciclistas com qualidade e visual esportivo.',
    image: '/infantil.jpg',
    badge: 'Segurança para crescer',
    icon: 'infantis',
  },
  {
    id: 'pecas',
    title: 'Peças e Acessórios',
    description:
      'Transmissões, pneus, capacetes, iluminação e itens essenciais para upgrade e manutenção.',
    image: '/D_Q_NP_622185-MLB72898514579_112023-C.jpg',
    badge: 'Tudo para equipar sua bike',
    icon: 'pecas',
  },
]

export const products: Product[] = [
  {
    id: 'oggi-eletrica-82-2026',
    name: 'OGGI Elétrica 8.2 2026',
    brand: 'OGGI',
    category: 'eletricas',
    price: 13490,
    oldPrice: 14990,
    image: '/OGGI Elétrica 8.2 2026.png',
    description:
      'E-bike urbana com visual robusto, assistência progressiva e autonomia para rodar a cidade inteira.',
    tag: 'Lançamento 2026',
    specs: ['Motor assistido', 'Freios a disco', 'Autonomia urbana'],
  },
  {
    id: 'mtb-aro-29-aluminio',
    name: 'MTB Aro 29 Alumínio Trail',
    brand: 'OGGI',
    category: 'adultas',
    price: 3890,
    oldPrice: 4290,
    image: '/MTB Aro 29 Alumínio Trail.jpg',
    description:
      'Bike aro 29 em alumínio com geometria esportiva, pronta para as ruas e para aquele pedal no fim de semana.',
    tag: 'Mais vendida',
    specs: ['Quadro alumínio', '21 velocidades', 'Suspensão dianteira'],
  },
  {
    id: 'oggi-big-wheel-73',
    name: 'OGGI Big Wheel 7.3',
    brand: 'OGGI',
    category: 'adultas',
    price: 5890,
    image: '/7-3-verde-2024-scaled-1.jpg',
    description:
      'Modelo premium para quem quer trocar de nível, com transmissão refinada e rodagem precisa.',
    tag: 'Upgrade de performance',
    specs: ['Aro 29', 'Geometria OGGI', 'Freio hidráulico'],
  },
  {
    id: 'bike-infantil-aro-20',
    name: 'Bike Infantil Aro 20 Explorer Kids',
    brand: 'OGGI',
    category: 'infantis',
    price: 1590,
    oldPrice: 1790,
    image: '/infantil.jpg',
    description:
      'Estrutura leve, grafismo moderno e pilotagem estável para acompanhar a evolução das crianças.',
    tag: 'Linha infantil',
    specs: ['Aro 20', 'Freio V-brake', 'Quadro reforçado'],
  },
  {
    id: 'kit-shimano-deore-12v',
    name: 'Kit Shimano Deore 12v',
    brand: 'Shimano',
    category: 'pecas',
    price: 1399,
    oldPrice: 1599,
    image: '/D_Q_NP_622185-MLB72898514579_112023-C.jpg',
    description:
      'Transmissão confiável para upgrade de desempenho com trocas precisas e excelente custo-benefício.',
    tag: 'Oficina e upgrade',
    specs: ['12 velocidades', 'Cassete incluso', 'Linha Shimano'],
  },
  {
    id: 'capacete-absolute-prime',
    name: 'Capacete Absolute Prime',
    brand: 'Absolute',
    category: 'pecas',
    price: 329,
    oldPrice: 389,
    image: '/61fRZLk+hDL._AC_SX679_.jpg',
    description:
      'Essencial para rodar com estilo, proteção e acabamento premium no dia a dia ou no treino.',
    tag: 'Acessório essencial',
    specs: ['Ventilação otimizada', 'Óculos incluso', 'Ajuste rápido'],
  },
]

export const brands: Brand[] = [
  {
    name: 'OGGI',
    subtitle: 'Revenda destaque em bikes e elétricas',
    logo: '/oggi-seeklogo.png',
  },
  {
    name: 'Shimano',
    subtitle: 'Transmissão e confiabilidade',
    logo: '/shimano-seeklogo.png',
  },
  {
    name: 'Absolute',
    subtitle: 'Acessórios com visual esportivo',
    logo: '/absolute-seeklogo.png',
  },
  {
    name: 'Kenda',
    subtitle: 'Pneus para cidade e trilha',
    logo: '/kenda-seeklogo.png',
  },
  {
    name: 'Continental',
    subtitle: 'Performance e durabilidade',
    logo: '/continental-seeklogo.png',
  },
  {
    name: 'GTA',
    subtitle: 'Peças e componentes do dia a dia',
    logo: '/gta-seeklogo.png',
  },
]

export const promotions: Promotion[] = [
  {
    productId: 'oggi-eletrica-82-2026',
    headline: 'Promoção do Momento',
    description: 'Condição especial para levar a nova elétrica OGGI com atendimento personalizado.',
    kicker: 'Parcelamento facilitado',
  },
  {
    productId: 'kit-shimano-deore-12v',
    headline: 'Upgrade de Oficina',
    description: 'Kit completo com preço promocional para quem quer sair da revisão já com a bike renovada.',
    kicker: 'Estoque limitado',
  },
  {
    productId: 'capacete-absolute-prime',
    headline: 'Acessório em Oferta',
    description: 'Conjunto premium para proteção e presença esportiva, perfeito para cidade e pedal recreativo.',
    kicker: 'Compra rápida no WhatsApp',
  },
]

export const advantages: Advantage[] = [
  {
    title: 'Qualidade comprovada',
    description: 'Marcas reconhecidas, curadoria criteriosa e bikes selecionadas para rodar com confiança.',
    icon: 'qualidade',
  },
  {
    title: 'Preço justo da região',
    description: 'Condições competitivas para bikes, elétricas, peças e acessórios com ótimo custo-benefício.',
    icon: 'preco',
  },
  {
    title: 'Mais de 30 anos',
    description: 'Desde 1994, a loja acompanha gerações de clientes em Novo Horizonte e cidades vizinhas.',
    icon: 'tradicao',
  },
  {
    title: 'Entrega local',
    description: 'Atendimento ágil para Novo Horizonte-SP e suporte próximo para facilitar a compra.',
    icon: 'entrega',
  },
  {
    title: 'Montagem gratuita',
    description: 'Bicicletas entregues prontas para pedalar, revisadas e ajustadas na saída da loja.',
    icon: 'montagem',
  },
  {
    title: 'Atendimento do Celsinho',
    description: 'Conversa direta, indicação certa e acompanhamento consultivo para encontrar a melhor opção.',
    icon: 'atendimento',
  },
]

export const instagramPosts: InstagramPost[] = [
  {
    id: 'insta-1',
    image:
      'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80',
    title: 'Entrega especial',
    caption: 'OGGI pronta para sair pedalando pelas ruas de Novo Horizonte.',
    likes: '214 curtidas',
  },
  {
    id: 'insta-2',
    image: '/OGGI Elétrica 8.2 2026.png',
    title: 'Elétrica em destaque',
    caption: 'Mobilidade premium para quem quer chegar mais longe com estilo.',
    likes: '186 curtidas',
  },
  {
    id: 'insta-3',
    image: '/D_Q_NP_622185-MLB72898514579_112023-C.jpg',
    title: 'Upgrade de transmissão',
    caption: 'Oficina afinada e peças certas para transformar o pedal.',
    likes: '129 curtidas',
  },
  {
    id: 'insta-4',
    image: '/infantil.jpg',
    title: 'Linha infantil',
    caption: 'Mais segurança e diversão para os pequenos ciclistas da família.',
    likes: '164 curtidas',
  },
  {
    id: 'insta-5',
    image:
      'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=80',
    title: 'Bikes premium',
    caption: 'Seleção esportiva com acabamento de loja especializada.',
    likes: '241 curtidas',
  },
  {
    id: 'insta-6',
    image: '/61fRZLk+hDL._AC_SX679_.jpg',
    title: 'Acessórios certos',
    caption: 'Capacetes, óculos e detalhes que deixam o pedal completo.',
    likes: '118 curtidas',
  },
]

export const contactInfo: ContactInfo = {
  address: 'Rua Quinze de Novembro, 620 - Centro, Novo Horizonte - SP, 14960-000',
  city: 'Novo Horizonte-SP',
  phone: '(17) 98129-3699',
  attendant: 'Celsinho',
  hours: 'Segunda a sábado, das 8h às 18h',
  slogan: 'Mais de 30 anos pedalando com você',
}

export const googleMapsEmbedUrl =
  'https://www.google.com/maps?q=Rua%20Quinze%20de%20Novembro%20620%20Novo%20Horizonte%20SP&output=embed'

export const googleMapsSearchUrl =
  'https://www.google.com/maps/search/?api=1&query=Rua+Quinze+de+Novembro+620+Novo+Horizonte+SP'
