import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group flex flex-col rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      {product.tag && (
        <span className="mb-3 w-fit rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
          {product.tag}
        </span>
      )}
      <div className="flex h-32 items-center justify-center text-7xl transition group-hover:scale-110">
        {product.emoji}
      </div>
      <h3 className="mt-4 flex-1 text-lg font-semibold text-gray-800">{product.name}</h3>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-red-700">
          {product.price.toLocaleString('ru-RU')} ₽
        </span>
        <button
          onClick={handleAdd}
          className={`rounded-full px-4 py-2 text-sm font-medium text-white transition ${
            added ? 'bg-green-600' : 'bg-red-700 hover:bg-red-800 active:scale-95'
          }`}
        >
          {added ? '✓ В корзине' : 'В корзину'}
        </button>
      </div>
    </div>
  )
}
