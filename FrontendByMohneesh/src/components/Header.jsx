import { useState, useContext, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Search, Package } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import BrandMark from './BrandMark';
import './Header.scss';

const NAV_ITEMS = [
  { label: 'shop all', to: '/shop', cat: 'All' },
  { label: 'wooden toys', to: '/shop?category=Wooden%20Toys', cat: 'Wooden Toys' },
  { label: 'plush & cuddly', to: '/shop?category=Plush%20%26%20Cuddly', cat: 'Plush & Cuddly' },
  { label: 'building & blocks', to: '/shop?category=Building%20%26%20Blocks', cat: 'Building & Blocks' },
  { label: 'puzzles & games', to: '/shop?category=Puzzles%20%26%20Games', cat: 'Puzzles & Games' },
  { label: 'pretend & music', to: '/shop?category=Pretend%20%26%20Music', cat: 'Pretend & Music' },
  { label: 'sale', to: '/shop?category=Sale', cat: 'Sale' },
];

const Header = () => {
  const { user } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const currentCat = new URLSearchParams(location.search).get('category') || 'All';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
    setSearchOpen(false);
  };

  return (
    <header className={`paper-header ${scrolled ? 'is-scrolled' : ''}`}>
      {/* 30% Light Blue Announcement Strip */}
      <div className="paper-header__announcement">
        <span>Free shipping over ₹199 — safe, joyful toys for curious kids</span>
      </div>

      {/* 60% Crisp White Brand Row & Utility Controls */}
      <div className="paper-header__top">
        <div className="container paper-header__top-inner">
          <div className="paper-header__util paper-header__util--left">
            <button
              type="button"
              className="util-icon-btn"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search kids toys"
            >
              <Search size={17} strokeWidth={1.9} />
              <span className="util-label">search</span>
            </button>
            {user && (
              <Link
                to="/orders"
                className={`util-icon-btn ${location.pathname.startsWith('/orders') ? 'is-active' : ''}`}
              >
                <Package size={17} strokeWidth={1.9} />
                <span className="util-label">orders</span>
              </Link>
            )}
          </div>

          <Link to="/" className="paper-header__brand" aria-label="ShopMe Toy Co. Home">
            <BrandMark />
          </Link>

          <div className="paper-header__util paper-header__util--right">
            <Link
              to={user ? '/profile' : '/login'}
              className={`util-icon-btn ${location.pathname === '/profile' ? 'is-active' : ''}`}
              aria-label={user ? 'My Profile' : 'Log In'}
            >
              <User size={17} strokeWidth={1.9} />
              <span className="util-label">{user ? user.name?.split(' ')[0] || 'account' : 'log in'}</span>
            </Link>

            <Link
              to={user ? '/cart' : '/login'}
              className="util-bag-btn"
              aria-label={`Shopping bag with ${cartCount} items`}
            >
              <ShoppingBag size={17} strokeWidth={1.9} />
              <span className="util-label">bag</span>
              {cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </Link>

            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Search Drawer */}
      {searchOpen && (
        <div className="paper-header__search-bar">
          <form className="container paper-header__search-form" onSubmit={handleSearchSubmit}>
            <Search size={16} />
            <input
              type="text"
              placeholder="search wooden cars, teddy bears, blocks, puzzles, xylophones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-pill btn-pill--orange">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Light Blue Rule + Monospace Navigation Bar */}
      <nav className="paper-header__nav" aria-label="Primary categories">
        <div className="container paper-header__nav-inner">
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === '/shop' &&
              currentCat.toLowerCase() === item.cat.toLowerCase();
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`paper-nav-link ${isActive ? 'is-active' : ''} ${
                  item.cat === 'Sale' ? 'is-sale' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="paper-header__drawer">
          <div className="drawer-links">
            <Link to="/" className="drawer-item">
              home
            </Link>
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} to={item.to} className="drawer-item">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="drawer-footer">
            {user ? (
              <>
                <Link to="/orders" className="btn-pill btn-pill--outline">
                  My Orders
                </Link>
                <Link to="/profile" className="btn-pill btn-pill--ink">
                  Profile
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-pill btn-pill--outline">
                  Log In
                </Link>
                <Link to="/register" className="btn-pill btn-pill--orange">
                  Join Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
