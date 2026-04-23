import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useEffect } from 'react'
import { useCart } from '../../context/useCart'
import { createCartMessage, formatCurrency } from '../../utils/formatters'

export function CartModal() {
  const {
    items,
    isOpen,
    totalPrice,
    closeCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart()

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeCart()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [closeCart, isOpen])

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
        >
          <motion.aside
            className="section-card flex h-[88vh] w-full max-w-2xl flex-col rounded-b-none rounded-t-[2rem] p-5 sm:h-auto sm:max-h-[86vh] sm:rounded-[2rem] sm:p-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-energy">Carrinho</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Atendimento pelo WhatsApp
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-6 text-white/65">
                  Monte os itens de interesse e finalize o atendimento direto com a loja.
                </p>
              </div>

              <button
                type="button"
                onClick={closeCart}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-white/20 hover:text-white"
                aria-label="Fechar carrinho"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-4 py-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.05] text-energy">
                  <ShoppingBag className="h-8 w-8" />
                </span>
                <div>
                  <h4 className="font-display text-xl font-semibold text-white">
                    Seu carrinho está vazio
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Adicione bikes, peças ou acessórios para solicitar atendimento com orçamento.
                  </p>
                </div>
                <button type="button" onClick={closeCart} className="cta-primary">
                  Continuar navegando
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[1.6rem] border border-white/10 bg-black/20 p-4"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-24 rounded-2xl object-cover"
                        />

                        <div className="flex flex-1 flex-col gap-3">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-xs uppercase tracking-[0.28em] text-cycling">
                                {item.brand}
                              </p>
                              <h4 className="mt-1 font-display text-lg font-semibold text-white">
                                {item.name}
                              </h4>
                              <p className="mt-1 text-sm text-white/60">{item.tag}</p>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="text-white/50 transition hover:text-white"
                              aria-label={`Remover ${item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04]">
                              <button
                                type="button"
                                onClick={() => decreaseQuantity(item.id)}
                                className="px-3 py-2 text-white/70 transition hover:text-white"
                                aria-label={`Diminuir quantidade de ${item.name}`}
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="min-w-10 text-center text-sm font-semibold text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => increaseQuantity(item.id)}
                                className="px-3 py-2 text-white/70 transition hover:text-white"
                                aria-label={`Aumentar quantidade de ${item.name}`}
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>

                            <p className="font-display text-lg font-semibold text-white">
                              {formatCurrency(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center justify-between text-sm text-white/65">
                    <span>Total estimado</span>
                    <span className="font-display text-2xl font-bold text-white">
                      {formatCurrency(totalPrice)}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={createCartMessage(items)}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-primary flex-1"
                    >
                      Finalizar via WhatsApp
                    </a>
                    <button type="button" onClick={clearCart} className="cta-secondary flex-1">
                      Limpar carrinho
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}