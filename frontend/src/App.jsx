import { useMemo, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import TrustRow from './components/TrustRow/TrustRow'
import Collection from './components/Collection/Collection'
import Story from './components/Story/Story'
import QuoteSection from './components/QuoteSection/QuoteSection'
import Newsletter from './components/Newsletter/Newsletter'
import Footer from './components/Footer/Footer'
import herbal from './assets/product-herbal.png'
import gurjo from './assets/product-gurjo.png'
import ladoo from './assets/product-ladoo.png'
import energy from './assets/product-energy.png'
import incense from './assets/product-incense.png'

const products = [
  {
    name: 'Herbal Tea',
    subtitle: 'A soothing daily ritual',
    price: 'Rs. 650',
    category: 'Teas',
    image: herbal,
    tag: 'Best seller',
  },
  {
    name: 'Gurjo Tea',
    subtitle: 'Mountain-grown immunity blend',
    price: 'Rs. 850',
    category: 'Teas',
    image: gurjo,
    tag: 'Loved locally',
  },
  {
    name: 'Nourishing Ladoo',
    subtitle: 'Hand-rolled Himalayan bites',
    price: 'Rs. 480',
    category: 'Wellness',
    image: ladoo,
    tag: 'New',
  },
  {
    name: 'Energy Blend',
    subtitle: 'A grounded start to the day',
    price: 'Rs. 720',
    category: 'Wellness',
    image: energy,
    tag: 'Daily essential',
  },
  {
    name: 'Peace Incense',
    subtitle: 'A fragrant moment of stillness',
    price: 'Rs. 390',
    category: 'Rituals',
    image: incense,
    tag: 'Small batch',
  },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cartCount, setCartCount] = useState(0)
  const [searchOpen, setSearchOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return products
    }

    return products.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="site-shell">
      <div className="announcement">
        Free delivery across Nepal on orders over Rs. 1,500
        <span>✦</span>
        Made with care in the Himalayas
      </div>

      <Navbar
        cartCount={cartCount}
        onSearch={() => setSearchOpen(!searchOpen)}
      />

      {searchOpen && (
        <div className="search-bar">
          <input
            autoFocus
            placeholder="Search our collection..."
            aria-label="Search products"
          />
          <button onClick={() => setSearchOpen(false)}>Close</button>
        </div>
      )}

      <main>
        <Hero />
        <TrustRow />
        <Collection
          products={visibleProducts}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToBasket={() => setCartCount(cartCount + 1)}
        />
        <Story />
        <QuoteSection />
        <Newsletter
          email={email}
          setEmail={setEmail}
          subscribed={subscribed}
          onSubscribe={() => setSubscribed(true)}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
