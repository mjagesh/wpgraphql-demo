import { Link } from 'react-router-dom';
import '../styles/Header.css';
import jmlogo from '/jagesh_madhaiyan_minimal.svg';

export default function Header() {

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src={jmlogo} alt="JM Logo" className="logo-image" />
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/posts" className="nav-link">
            Posts/Blog
          </Link>
        </nav>
      </div>
    </header>
  );
}
