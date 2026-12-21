import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Get products when the page opens.
    getProducts()
      .then((data) => {
        setProducts(data);
      })
      .catch(() => {
        setError("Products could not be loaded. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Show only products that match the search.
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <main>
      <section className="welcome-section">
        <div className="container">
          <h1>Welcome to Product Listing</h1>
          <p>Explore different products and find something you like.</p>
          <a href="#products" className="btn btn-primary">Explore Products</a>
        </div>
      </section>

      <section className="container py-5" id="products">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h2 className="mb-1">Our Products</h2>
            <p className="text-muted mb-0">
              {loading ? "Loading products..." : `${filteredProducts.length} products found`}
            </p>
          </div>

          <input
            type="text"
            className="form-control search-input"
            placeholder="Search by product name"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>

        {loading && <p className="alert alert-info">Please wait, products are loading.</p>}
        {error && <p className="alert alert-warning">{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="alert alert-secondary">No products found.</p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div className="col-sm-6 col-lg-4 col-xl-3" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="page-footer">
        <div className="container">
          <p className="mb-0">Product Listing | © 2026</p>
        </div>
      </footer>
    </main>
  );
}

export default Products;
