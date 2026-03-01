import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchGraphQL, queries } from '../graphql';
import '../styles/Shop.css';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchGraphQL(queries.getAllProducts);
        setProducts(data.products?.nodes || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) return <div className="container"><p>Loading products...</p></div>;

  // If products query fails, show a message that WooCommerce might not be available
  if (error) {
    return (
      <div className="container">
        <h1>Shop</h1>
        <div className="shop-notice">
          <p>
            WooCommerce products are not available on this WordPress site.
            The API endpoint doesn't support product queries.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <div className="container">
        <h1>Shop</h1>
        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                {product.image?.sourceUrl && (
                  <img
                    src={product.image.sourceUrl}
                    alt={product.name}
                    className="product-image"
                  />
                )}
                <div className="product-info">
                  <h2>{product.name}</h2>
                  <p className="product-price">${product.price || product.regularPrice || 'N/A'}</p>
                  <div
                    className="product-description"
                    dangerouslySetInnerHTML={{
                      __html: product.shortDescription || product.description || '',
                    }}
                  />
                  <Link
                    to={`/product/${product.slug}`}
                    className="btn btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}
