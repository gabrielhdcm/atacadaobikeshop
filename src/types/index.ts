export type ProductCategory = 'adultas' | 'eletricas' | 'infantis' | 'pecas'

export type CategoryIcon = 'adultas' | 'eletricas' | 'infantis' | 'pecas'

export type AdvantageIcon =
  | 'qualidade'
  | 'preco'
  | 'tradicao'
  | 'entrega'
  | 'montagem'
  | 'atendimento'

export interface NavItem {
  label: string
  href: string
}

export interface HeroMetric {
  label: string
  value: string
}

export interface Category {
  id: ProductCategory
  title: string
  description: string
  image: string
  badge: string
  icon: CategoryIcon
}

export interface Product {
  id: string
  name: string
  brand: string
  category: ProductCategory
  price: number
  oldPrice?: number
  image: string
  description: string
  tag: string
  specs: string[]
}

export interface CartItem extends Product {
  quantity: number
}

export interface Brand {
  name: string
  subtitle: string
  logo?: string
}

export interface Promotion {
  productId: string
  headline: string
  description: string
  kicker: string
}

export interface Advantage {
  title: string
  description: string
  icon: AdvantageIcon
}

export interface InstagramPost {
  id: string
  image: string
  title: string
  caption: string
  likes: string
}

export interface ContactInfo {
  address: string
  city: string
  phone: string
  attendant: string
  hours: string
  slogan: string
}