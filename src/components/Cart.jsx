import { useCart } from '../context/CartContext'

export default function Cart({ open, onClose }) {
  const { items, changeQty, removeItem, clearCart, total } = useCart()

  return (
    <div
      className={`fixed inset-0 z-30 transition ${open ? 'visible' : 'invisible'}`}
    >
      {/* Затемнение */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Панель */}
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <h2 className="text-xl font-bold text-gray-800">🛒 Ваша корзина</h2>
          <button onClick={onClose} className="text-2xl text-gray-400 hover:text-gray-600">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="flex flex-1 items-center justify-center text-gray-400">
            Корзина пуста 🎁
          </p>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-gray-100 overflow-y-auto p-5">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4">
                  <span className="text-4xl">{item.emoji}</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.price.toLocaleString('ru-RU')} ₽
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => changeQty(item.id, -1)}
                      className="h-8 w-8 rounded-full bg-gray-100 font-bold hover:bg-gray-200"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{item.qty}</span>
                    <button
                      onClick={() => changeQty(item.id, 1)}
                      className="h-8 w-8 rounded-full bg-gray-100 font-bold hover:bg-gray-200"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-gray-200 p-5">
              <div className="mb-4 flex items-center justify-between text-lg font-bold">
                <span>Итого:</span>
                <span className="text-red-700">{total.toLocaleString('ru-RU')} ₽</span>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 rounded-full bg-red-700 py-3 font-semibold text-white transition hover:bg-red-800">
                  Оформить заказ
                </button>
                <button
                  onClick={clearCart}
                  className="rounded-full border border-gray-300 px-5 text-gray-500 transition hover:bg-gray-100"
                >
                  Очистить
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
