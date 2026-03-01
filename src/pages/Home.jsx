import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to WPGraphQL Demo</h1>
        <p>
          This is a demonstration of WPGraphQL integration with React. Browse our
          blog posts and products from a WordPress site using GraphQL API.
        </p>
        <div className="hero-buttons">
          <a href="/posts" className="btn btn-primary">
            Read Blog Posts
          </a>
          <a href="/shop" className="btn btn-secondary">
            Shop Products
          </a>
        </div>
      </div>

      <section className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📝 Blog Posts</h3>
            <p>Browse and read all blog posts from the WordPress site with rich content.</p>
          </div>
          <div className="feature-card">
            <h3>🛍️ Products</h3>
            <p>Explore products from the WooCommerce store integrated with WordPress.</p>
          </div>
          <div className="feature-card">
            <h3>⚡ GraphQL Powered</h3>
            <p>Built with GraphQL for efficient and flexible data retrieval.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
