import ProductCard from '../ProductCard/ProductCard'

const Arrow = () => <span aria-hidden="true">↗</span>

const categories = ['All', 'Teas', 'Wellness', 'Rituals']

const Collection = ({
  products,
  activeCategory,
  onCategoryChange,
  onAddToBasket,
}) => (
  <section className="collection section-pad" id="collection">
    <div className="section-heading">
      <div>
        <p className="eyebrow">The everyday collection</p>
        <h2>
          Find your <em>ritual.</em>
        </h2>
      </div>
      <p className="section-intro">
        Simple, nourishing goods inspired by the quiet wisdom of the mountains.
      </p>
    </div>

    <div className="category-row">
      {categories.map((category) => (
        <button
          className={activeCategory === category ? 'active' : ''}
          key={category}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
      <a href="#collection" className="view-all">
        View all products <Arrow />
      </a>
    </div>

    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          product={product}
          onAddToBasket={onAddToBasket}
          key={product.name}
        />
      ))}
    </div>
  </section>
)

export default Collection
