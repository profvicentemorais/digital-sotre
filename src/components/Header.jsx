import { useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import miniCartIcon from '../assets/mini-cart.svg';
import searchIcon from '../assets/search-icon.svg';
import { createRateLimiter, sanitizeSearchQuery } from '../utils/security';
import './Header.css';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const allowSearch = useMemo(() => createRateLimiter(8, 5000), []);

  const handleSearch = (event) => {
    if (event) event.preventDefault();
    if (!allowSearch()) return;

    const cleanQuery = sanitizeSearchQuery(searchTerm);
    if (cleanQuery) {
      navigate(`/products?filter=${encodeURIComponent(cleanQuery)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <header className="ds-header">
      <div className="container">
        <div className="ds-header-top">
          <Link to="/" className="ds-header-logo" aria-label="Página inicial Digital Store">
            <Logo variant="header" />
          </Link>

          <form className="ds-search-form" onSubmit={handleSearch} role="search">
            <input
              type="text"
              className="ds-search-input"
              placeholder="Pesquisar produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              maxLength={80}
              aria-label="Pesquisar produto"
            />
            <button
              type="submit"
              className="ds-search-btn"
              aria-label="Buscar"
            >
              <img src={searchIcon} alt="" width={20} height={20} />
            </button>
          </form>

          <div className="ds-header-actions">
            <Link to="/cadastro" className="ds-register-link">
              Cadastre-se
            </Link>
            <Link to="/login" className="ds-login-btn">
              Entrar
            </Link>
            <div className="ds-cart-wrapper" aria-label="Carrinho de compras">
              <img src={miniCartIcon} alt="Carrinho de compras" width={24} height={24} />
            </div>
          </div>
        </div>

        <nav className="ds-nav" aria-label="Navegação principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'ds-nav-link active' : 'ds-nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/produtos"
            className={({ isActive }) => (isActive ? 'ds-nav-link active' : 'ds-nav-link')}
          >
            Produtos
          </NavLink>
          <NavLink
            to="/categorias"
            className={({ isActive }) => (isActive ? 'ds-nav-link active' : 'ds-nav-link')}
          >
            Categorias
          </NavLink>
          <NavLink
            to="/meus-pedidos"
            className={({ isActive }) => (isActive ? 'ds-nav-link active' : 'ds-nav-link')}
          >
            Meus Pedidos
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
