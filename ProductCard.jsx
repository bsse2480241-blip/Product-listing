function ProductCard({ product }) {
  return (
    <div className="card product-card h-100">
      <img
        src={product.thumbnail}
        className="card-img-top product-image"
        alt={product.title}
      />

      <div className="card-body d-flex flex-column">
        <p className="text-muted small mb-1">{product.category}</p>
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text">{product.description}</p>

        <div className="mt-auto">
          <p className="product-price mb-2">
            Rs. {product.price.toLocaleString("en-PK")}
          </p>
          <button className="btn btn-primary w-100" type="button">
            View Product
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
