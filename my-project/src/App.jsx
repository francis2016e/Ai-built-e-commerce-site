import { useEffect, useMemo, useState } from 'react'

function formatCurrency(amount) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cartItems')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(cartItems))
    } catch {
      // ignore write errors
    }
  }, [cartItems])

  const products = useMemo(
    () => [
      { id: 'rice', name: 'Premium Rice (5kg)', price: 14.99, category: 'Foodstuffs', emoji: '🍚' },
      { id: 'pasta', name: 'Italian Pasta', price: 3.49, category: 'Foodstuffs', emoji: '🍝' },
      { id: 'bread', name: 'Wholegrain Bread', price: 2.99, category: 'Foodstuffs', emoji: '🍞' },
      { id: 'eggs', name: 'Free-range Eggs (12)', price: 4.59, category: 'Foodstuffs', emoji: '🥚' },
      { id: 'milk', name: 'Organic Milk (1L)', price: 1.79, category: 'Beverages', emoji: '🥛' },
      { id: 'coffee', name: 'Arabica Coffee Beans', price: 9.99, category: 'Beverages', emoji: '☕' },
      { id: 'tea', name: 'Herbal Tea Assortment', price: 5.49, category: 'Beverages', emoji: '🫖' },
      { id: 'juice', name: 'Fresh Orange Juice (1L)', price: 3.99, category: 'Beverages', emoji: '🧃' },
    ],
    []
  )

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )
  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        const product = products.find(p => p.id === item.productId)
        return sum + (product ? product.price * item.quantity : 0)
      }, 0),
    [cartItems, products]
  )

  function addToCart(productId) {
    setCartItems(current => {
      const existing = current.find(i => i.productId === productId)
      if (existing) {
        return current.map(i =>
          i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...current, { productId, quantity: 1 }]
    })
  }

  function increaseQuantity(productId) {
    setCartItems(current =>
      current.map(i =>
        i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
      )
    )
  }

  function decreaseQuantity(productId) {
    setCartItems(current =>
      current
        .map(i =>
          i.productId === productId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter(i => i.quantity > 0)
    )
  }

  function removeFromCart(productId) {
    setCartItems(current => current.filter(i => i.productId !== productId))
  }

  function clearCart() {
    setCartItems([])
  }

  const grouped = useMemo(() => {
    return {
      Foodstuffs: products.filter(p => p.category === 'Foodstuffs'),
      Beverages: products.filter(p => p.category === 'Beverages'),
    }
  }, [products])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />

        <section id="menu" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-2xl font-semibold mb-6">Foodstuffs</h2>
          <ProductGrid items={grouped.Foodstuffs} onAdd={addToCart} />

          <h2 className="text-2xl font-semibold mt-12 mb-6">Beverages</h2>
          <ProductGrid items={grouped.Beverages} onAdd={addToCart} />
        </section>
      </main>

      <Footer />

      <CartDrawer
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        products={products}
        total={cartTotal}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
    </div>
  )
}

function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-bold text-lg">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-green-600 text-white">🛒</span>
          FreshMart
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#home" className="text-gray-600 hover:text-gray-900">Home</a>
          <a href="#menu" className="text-gray-600 hover:text-gray-900">Menu</a>
          <a href="#contact" className="text-gray-600 hover:text-gray-900">Contact</a>
        </nav>
        <button
          aria-label="Open cart"
          onClick={onCartClick}
          className="relative inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium shadow-sm hover:bg-gray-50"
        >
          <CartIcon />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-green-600 px-1 text-xs font-semibold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-green-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              Fresh Foodstuffs & Beverages, Delivered Daily
            </h1>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Shop pantry essentials and refreshing drinks in one place. Quality
              products at friendly prices.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#menu" className="rounded-md bg-green-600 px-5 py-3 text-white font-semibold shadow hover:bg-green-700">
                Browse Menu
              </a>
              <a href="#contact" className="rounded-md border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50">
                Contact Us
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-xl bg-green-100 grid place-items-center text-7xl">
              🥗
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductGrid({ items, onAdd }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((product) => (
        <article key={product.id} className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition">
          <div className="aspect-square w-full rounded-lg bg-gray-50 grid place-items-center text-6xl">
            <span className="transition-transform group-hover:scale-110">{product.emoji}</span>
          </div>
          <h3 className="mt-4 font-semibold text-gray-900">{product.name}</h3>
          <p className="mt-1 text-sm text-gray-600">{product.category}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-bold text-gray-900">{formatCurrency(product.price)}</span>
            <button
              onClick={() => onAdd(product.id)}
              className="rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              Add to cart
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}

function CartDrawer({
  open,
  onClose,
  cartItems,
  products,
  total,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden="true"
      />
      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform bg-white shadow-xl transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Shopping cart panel"
      >
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button onClick={onClose} className="rounded-md border border-gray-200 px-3 py-1.5 text-sm hover:bg-gray-50">Close</button>
        </div>
        <div className="flex h-[calc(100%-4rem)] flex-col">
          <div className="flex-1 overflow-auto p-4">
            {cartItems.length === 0 ? (
              <p className="text-gray-600">Your cart is empty.</p>
            ) : (
              <ul className="space-y-4">
                {cartItems.map(item => {
                  const product = products.find(p => p.id === item.productId)
                  if (!product) return null
                  return (
                    <li key={item.productId} className="flex items-center gap-4 rounded-lg border border-gray-200 p-3">
                      <div className="h-14 w-14 rounded-md bg-gray-50 grid place-items-center text-2xl">{product.emoji}</div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.category}</p>
                        <p className="mt-1 text-sm font-semibold">{formatCurrency(product.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => onDecrease(item.productId)} className="h-8 w-8 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50">-</button>
                        <span className="w-6 text-center font-semibold">{item.quantity}</span>
                        <button onClick={() => onIncrease(item.productId)} className="h-8 w-8 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50">+</button>
                      </div>
                      <button onClick={() => onRemove(item.productId)} className="ml-2 text-sm text-red-600 hover:underline">Remove</button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Subtotal</span>
              <span className="text-lg font-semibold">{formatCurrency(total)}</span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                onClick={onClear}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
              >
                Clear
              </button>
              <button
                className="flex-1 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

function Footer() {
  return (
    <footer id="contact" className="mt-16 border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} FreshMart. All rights reserved.</p>
        <div className="text-sm text-gray-600">
          Email: <a className="font-medium text-gray-800 hover:underline" href="mailto:support@freshmart.local">support@freshmart.local</a>
        </div>
      </div>
    </footer>
  )
}

function CartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M2.25 3a.75.75 0 0 0 0 1.5h1.386c.2 0 .376.13.434.321l2.63 8.544a2.25 2.25 0 0 0 2.149 1.585h7.868a2.25 2.25 0 0 0 2.149-1.585l1.857-6.03A.75.75 0 0 0 20.95 6H6.744l-.6-1.946A1.875 1.875 0 0 0 3.636 2.25H2.25z"/>
      <path d="M8.25 20.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>
    </svg>
  )
}

export default App
