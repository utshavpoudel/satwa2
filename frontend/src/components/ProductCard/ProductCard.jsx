const ProductCard = ({ product, onAddToBasket }) => (
  <article className="product-card">
    <div className="product-image">
      <img src={product.image} alt={product.name} />
      <span className="tag">{product.tag}</span>
      <button className="heart" aria-label={`Save ${product.name}`}>
        ♡
      </button>
    </div>

    <div className="product-info">
      <div>
        <h3>{product.name}</h3>
        <p>{product.subtitle}</p>
      </div>
      <strong>{product.price}</strong>
    </div>

    <button className="add-button" onClick={onAddToBasket}>
      Add to basket <span>+</span>
    </button>
  </article>
)

export default ProductCard
