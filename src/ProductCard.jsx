function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <span className="discount-badge">
            −{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <h2 className="product-title">{product.title}</h2>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span
            className="product-rating"
            aria-label={`Рейтинг ${product.rating.toFixed(1)} из 5`}
          >
            <span aria-hidden="true">★</span> {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
