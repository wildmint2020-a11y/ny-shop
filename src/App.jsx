import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import { products } from './data/products'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-green-50">
        <Header onOpenCart={() => setCartOpen(true)} />

        {/* Баннер */}
        <section className="bg-gradient-to-r from-red-700 to-green-700 py-16 text-center text-white">
          <h2 className="text-4xl font-extrabold md:text-5xl">🎁 Новый год уже скоро!</h2>
          <p className="mt-3 text-lg text-white/90">
            Всё для праздника — со скидкой до 30%
          </p>
        </section>

        {/* Каталог */}
        <main className="mx-auto max-w-6xl px-4 py-12">
          <h3 className="mb-8 text-3xl font-bold text-gray-800">Каталог товаров</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </main>

        <footer className="bg-gray-900 py-8 text-center text-gray-400">
          © 2026 Новый год Shop · С наступающим! ❄
        </footer>

        <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  )
}
