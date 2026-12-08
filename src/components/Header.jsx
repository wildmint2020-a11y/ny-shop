import { useCart } from '../context/CartContext'

export default function Header({ onOpenCart }) {
  const { count } = useCart()

  return (
    <header className="sticky top-0 z-20 bg-red-700 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <h1 className="text-2xl font-bold tracking-wide">
          ❄ Новый год Shop
        </h1>
        <button
          onClick={onOpenCart}
          className="relative rounded-full bg-white/15 px-5 py-2 font-medium transition hover:bg-white/25"
        >
          🛒 Корзина
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs font-bold text-white">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
