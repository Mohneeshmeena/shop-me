import { useState, useEffect, useContext, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { API_BASE } from '../services/api';
import WaveDivider from '../components/WaveDivider';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import {
  cleanText,
  FALLBACK_PRODUCTS,
  TOY_CATEGORIES,
} from '../utils/formatters';
import './Shop.scss';

const ITEMS_PER_PAGE = 12;

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [usingFallback, setUsingFallback] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCat);
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);
  const [toast, setToast] = useState('');

  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    const paramSearch = searchParams.get('search') || '';
    setCategory(paramCat);
    setSearch(paramSearch);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (search.trim()) params.append('search', search.trim());
        if (category !== 'All') params.append('category', category);
        if (sort) params.append('sort', sort);
        params.append('page', String(page));
        params.append('limit', String(ITEMS_PER_PAGE));

        const res = await fetch(`${API_BASE}/products?${params}`);
        if (!res.ok) throw new Error('API unavailable');
        const data = await res.json();
        if (active) {
          setProducts(data.products || []);
          setTotalPages(Math.max(1, Number(data.totalPages) || 1));
          setTotalCount(Number(data.total) || (data.products || []).length);
          setUsingFallback(false);
        }
      } catch {
        if (active) setUsingFallback(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProducts();
    return () => {
      active = false;
    };
  }, [search, category, sort, page]);

  const displayedProducts = useMemo(() => {
    if (!usingFallback) return products;
    let list = [...FALLBACK_PRODUCTS];
    if (category === 'Sale') {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    } else if (category !== 'All') {
      list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
    return list;
  }, [usingFallback, products, category, search, sort]);

  const effectiveTotal = usingFallback ? displayedProducts.length : totalCount;
  const effectiveTotalPages = usingFallback ? 1 : totalPages;

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__shopToast);
    window.__shopToast = window.setTimeout(() => setToast(''), 2500);
  };

  const handleCategoryClick = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  const handleAddToCart = async (product, qty = 1) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (String(product._id).startsWith('demo-')) {
      showToast('Start the backend server to save live cart items');
      return;
    }
    await addToCart(product._id, qty, 'Standard');
    showToast(`${cleanText(product.name)} added to bag`);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > effectiveTotalPages || nextPage === page) return;
    setPage(nextPage);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSearch('');
    setSort('');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="paper-shop">
      {/* 30% Light Blue Editorial Shop Banner */}
      <section className="paper-shop__banner">
        <div className="container paper-shop__banner-inner reveal-up">
          <p className="eyebrow-mono">KIDS TOYS COLLECTION</p>
          <h1>
            {category === 'All'
              ? 'All kids toys & playroom gifts.'
              : category === 'Sale'
                ? 'Playroom deals & gift bundles.'
                : `${category} for happy playtimes.`}
          </h1>
          <p className="paper-shop__sub">
          Wooden vehicles, huggable plush companions, STEM blocks,
            puzzles, and musical toys—with free shipping over ₹199.
          </p>
        </div>
      </section>

      <WaveDivider color="#FFA873" bgTop="#CFE5F3" bgBottom="#FFFFFF" height={20} />

      {/* Filter & Controls Strip */}
      <section className="paper-shop__controls">
        <div className="container controls-row">
          <div className="cat-tabs" role="tablist" aria-label="Toy categories">
            {TOY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category.toLowerCase() === cat.toLowerCase()}
                className={`cat-tab ${category.toLowerCase() === cat.toLowerCase() ? 'is-active' : ''}`}
                onClick={() => handleCategoryClick(cat)}
              >
                {cat.toLowerCase()}
              </button>
            ))}
          </div>

          <div className="search-sort-wrap">
            <div className="search-field">
              <Search size={15} />
              <input
                type="text"
                placeholder="search kids toys..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
              {search && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <select
              className="sort-select"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              aria-label="Sort products"
            >
              <option value="">sort: featured</option>
              <option value="price-low">price: low to high</option>
              <option value="price-high">price: high to low</option>
              <option value="newest">newest arrivals</option>
            </select>
          </div>
        </div>
      </section>

      {/* 60% White Catalog Grid */}
      <section className="paper-shop__catalog">
        <div className="container">
          <div className="catalog-meta">
            <span>
              showing <strong>{displayedProducts.length}</strong> of{' '}
              <strong>{effectiveTotal}</strong> toys
              {effectiveTotalPages > 1 && ` • page ${page} of ${effectiveTotalPages}`}
            </span>
            {(category !== 'All' || search || sort) && (
              <button type="button" className="reset-link" onClick={resetFilters}>
                clear filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="paper-grid-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div className="paper-skeleton" key={i}>
                  <div className="paper-skeleton__img" />
                  <div className="paper-skeleton__line" />
                  <div className="paper-skeleton__rule" />
                  <div className="paper-skeleton__price" />
                </div>
              ))}
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="shop-empty">
              <h2>No toys matched your search.</h2>
              <p>Try clearing a filter or exploring another playroom shelf.</p>
              <button
                type="button"
                className="btn-pill btn-pill--orange"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="paper-grid-4">
                {displayedProducts.map((product, idx) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    index={idx}
                    onQuickAdd={handleAddToCart}
                    onQuickView={setActiveProduct}
                  />
                ))}
              </div>

              {effectiveTotalPages > 1 && (
                <nav className="paper-pagination" aria-label="Catalog pages">
                  <button
                    type="button"
                    className="page-btn"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                  >
                    <ChevronLeft size={15} />
                    <span>prev</span>
                  </button>

                  <div className="page-nums">
                    {Array.from({ length: effectiveTotalPages }, (_, idx) => idx + 1).map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`page-num ${page === num ? 'is-active' : ''}`}
                        onClick={() => handlePageChange(num)}
                        aria-current={page === num ? 'page' : undefined}
                      >
                        {num}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="page-btn"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === effectiveTotalPages}
                  >
                    <span>next</span>
                    <ChevronRight size={15} />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {toast && (
        <div className="editorial-toast" role="status">
          <span className="editorial-toast__dot" />
          <Check size={14} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export default Shop;
