import { Link } from 'react-router-dom';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          WPGraphQL Demo
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/posts" className="nav-link">
            Posts/Blog
          </Link>
          <Link to="/shop" className="nav-link">
            Shop
          </Link>
        </nav>
      </div>
    </header>
  );
}
