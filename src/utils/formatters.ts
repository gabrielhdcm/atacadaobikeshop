import type { CartItem, Product } from '../types'
import { whatsappBaseUrl } from '../data/siteData'

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCurrency(value: number) {
  return currencyFormatter.format(value)
}

export function createWhatsAppLink(message: string) {
  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

export function createProductMessage(product: Pick<Product, 'name' | 'price'>) {
  return createWhatsAppLink(
    `Olá! Tenho interesse no produto ${product.name} por ${formatCurrency(product.price)}. Pode me passar mais detalhes?`,
  )
}

export function createCartMessage(items: CartItem[]) {
  const lines = items.map(
    (item) => `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})`,
  )

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return createWhatsAppLink(
    `Olá! Quero finalizar meu atendimento com os itens abaixo:\n${lines.join('\n')}\n\nTotal estimado: ${formatCurrency(total)}\n\nAtendimento Atacadão Bike Shop.`,
  )
}