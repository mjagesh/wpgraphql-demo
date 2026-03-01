import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchGraphQL, queries } from '../graphql';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchGraphQL(queries.getProductBySlug, { slug });
        setProduct(data.productBySlug);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  if (loading) return <div className="container"><p>Loading product...</p></div>;

  if (error) {
    return (
      <div className="container">
        <p>Error loading product: {error}</p>
        <Link to="/shop" className="btn btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container">
        <p>Product not found.</p>
        <Link to="/shop" className="btn btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/shop" className="back-link">
          ← Back to Shop
        </Link>
        <div className="product-detail">
          {product.image?.sourceUrl && (
            <img
              src={product.image.sourceUrl}
              alt={product.name}
              className="product-detail-image"
            />
          )}
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <p className="product-detail-price">
              ${product.price || product.regularPrice || 'Price not available'}
            </p>
            {product.shortDescription && (
              <div
                className="product-short-description"
                dangerouslySetInnerHTML={{ __html: product.shortDescription }}
              />
            )}
            {product.description && (
              <div
                className="product-full-description"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            )}
            <button className="btn btn-primary btn-add-to-cart">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
