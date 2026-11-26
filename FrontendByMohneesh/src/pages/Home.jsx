import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Puzzle, Truck, Check } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { API_BASE } from '../services/api';
import WaveDivider from '../components/WaveDivider';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { cleanText, FALLBACK_PRODUCTS } from '../utils/formatters';
import './Home.scss';

const FEATURED_PRIORITY = [
  'Beechwood Car Carrier Truck Set',
  'Cozy Knit Sweater Teddy Bear',
  'Rainbow 8-Note Wooden Toy Xylophone',
  'Sunset Pastel Gradient 300-Piece Puzzle',
];

const CATEGORY_TILES = [
  {
    title: 'wooden toys & trains',
    category: 'Wooden Toys',
    image: '/images/toys/wooden-train.jpg',
  },
  {
    title: 'plush & cuddly friends',
    category: 'Plush & Cuddly',
    image: '/images/toys/plush-teddy.jpg',
  },
  {
    title: 'building & stem blocks',
    category: 'Building & Blocks',
    image: '/images/toys/lego-bricks.jpg',
  },
  {
    title: 'pretend & music play',
    category: 'Pretend & Music',
    image: '/images/toys/play-kitchen.jpg',
  },
];

const Home = () => {
  const [featured, setFeatured] = useState(FALLBACK_PRODUCTS.slice(0, 4));
  const [playroomPicks, setPlayroomPicks] = useState(FALLBACK_PRODUCTS.slice(4, 8));
  const [activeProduct, setActiveProduct] = useState(null);
  const [toast, setToast] = useState('');

  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    const fetchCatalog = async () => {
      try {
        const res = await fetch(`${API_BASE}/products?limit=32`);
        if (!res.ok) return;
        const data = await res.json();
        const all = Array.isArray(data.products) ? data.products : [];
        if (!mounted || all.length === 0) return;

        const heroFour = FEATURED_PRIORITY.map((name) =>
          all.find((p) => p.name.toLowerCase() === name.toLowerCase())
        ).filter(Boolean);

        const topRow = heroFour.length === 4 ? heroFour : all.slice(0, 4);
        const topIds = new Set(topRow.map((p) => p._id));
        const secondRow = all
          .filter((p) => !topIds.has(p._id) && ['Bestseller', 'Popular', 'New'].includes(p.tag))
          .slice(0, 4);

        setFeatured(topRow);
        setPlayroomPicks(secondRow.length === 4 ? secondRow : all.slice(4, 8));
      } catch {
        // Fallback kids toys stay displayed gracefully
      }
    };
    fetchCatalog();
    return () => {
      mounted = false;
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__shopmeToast);
    window.__shopmeToast = window.setTimeout(() => setToast(''), 2600);
  };

  const handleQuickAdd = async (product, qty = 1) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (String(product._id).startsWith('demo-')) {
      navigate('/shop');
      return;
    }
    await addToCart(product._id, qty, 'Standard');
    showToast(`${cleanText(product.name)} added to bag`);
  };

  return (
    <div className="paper-home">
      {/* 1. 50/50 EDITORIAL SPLIT HERO (TOYS PHOTO + 30% LIGHT BLUE PANEL + 10% LIGHT ORANGE CTA) */}
      <section className="paper-hero">
        <div className="paper-hero__media">
          <img
            src="/images/toys/toy-cars.jpg"
            alt="Natural beechwood toy car carrier truck with four wooden rolling cars"
          />
        </div>

        <div className="paper-hero__panel">
          <div className="paper-hero__copy reveal-up">
            <h1>
              Making room
              <br />
              for wonder &
              <br />
              joyful play.
            </h1>
            <p className="paper-hero__sub">
              Heirloom wooden toys, cloud-soft plush companions, and creative
              STEM blocks built for curious little hands.
            </p>
            <Link to="/shop" className="btn-pill btn-pill--orange paper-hero__cta">
              <span>Shop Toys</span>
              <ArrowRight size={13} strokeWidth={2.4} />
            </Link>
          </div>
        </div>
      </section>

      {/* 10% LIGHT ORANGE SCALLOPED WAVE DIVIDER */}
      <WaveDivider color="#FFA873" bgTop="#CFE5F3" bgBottom="#FFFFFF" height={24} />

      {/* 2. 60% WHITE FEATURED 4-COLUMN COLLECTION */}
      <section className="paper-featured">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow-mono">MADE FOR CURIOUS LITTLE MINDS.</p>
          </div>

          <div className="paper-grid-4">
            {featured.map((product, idx) => (
              <ProductCard
                key={product._id}
                product={product}
                index={idx}
                onQuickAdd={handleQuickAdd}
                onQuickView={setActiveProduct}
              />
            ))}
          </div>

          <div className="section-more">
            <Link to="/shop" className="btn-pill btn-pill--outline">
              <span>Explore All 32 Kids Toys</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. 50/50 EDITORIAL STORY SPLIT (30% LIGHT BLUE COPY + 10% LIGHT ORANGE ACCENT FRAME) */}
      <section className="paper-story" id="our-story">
        <div className="paper-story__text-block">
          <div className="paper-story__copy">
            <h2>
              Crafted for screen-free
              <br />
              childhood magic.
            </h2>
            <p>
              ShopMe Toy Co. is built for families who believe the best toys
              spark imagination instead of noisy batteries. We curate smooth
              beechwood vehicles, hypoallergenic plush friends, and thoughtful
              puzzles that grow alongside your child from nursery days to big-kid
              adventures.
            </p>
            <p>
              Non-toxic water-based paints. Splinter-free rounded edges. Every
              piece is safety-tested and designed to look right at home on your
              living room rug.
            </p>
            <Link to="/shop?category=Wooden%20Toys" className="paper-story__link">
              <span>browse wooden toys</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="paper-story__visual-block">
          <div className="dashed-frame">
            <div className="dashed-frame__inner">
              <img
                src="/images/toys/plush-bunny.jpg"
                alt="Soft pastel plush bunny, lamb, puppy, and teddy bear lined up on a white nursery shelf"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. 60% WHITE SHOP BY PLAY CATEGORY */}
      <section className="paper-categories">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow-mono">CURATED FOR EVERY AGE</p>
              <h2 className="editorial-heading">Build a calmer, brighter playroom.</h2>
            </div>
            <Link to="/shop" className="text-arrow-link">
              <span>view full toy box</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="category-cards">
            {CATEGORY_TILES.map((tile) => (
              <Link
                key={tile.category}
                to={`/shop?category=${encodeURIComponent(tile.category)}`}
                className="cat-card"
              >
                <div className="cat-card__img">
                  <img src={tile.image} alt={tile.title} loading="lazy" />
                </div>
                <div className="cat-card__bar">
                  <span>{tile.title}</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECOND LIVE COLLECTION ROW — PLAYROOM FAVORITES */}
      <section className="paper-bestsellers">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow-mono">PARENT & KID FAVORITES</p>
              <h2 className="editorial-heading">Fresh in the playroom.</h2>
            </div>
            <Link to="/shop?category=Sale" className="btn-pill btn-pill--orange">
              <span>Shop Gift Deals</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="paper-grid-4">
            {playroomPicks.map((product, idx) => (
              <ProductCard
                key={product._id}
                product={product}
                index={idx}
                onQuickAdd={handleQuickAdd}
                onQuickView={setActiveProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. 30% LIGHT BLUE PLAYROOM PROMISE STRIP */}
      <section className="paper-values">
        <div className="container paper-values__grid">
          <div className="value-item">
            <span className="value-item__icon"><ShieldCheck size={20} strokeWidth={1.8} /></span>
            <h4>Child-Safe Materials</h4>
            <p>BPA-free, non-toxic water-based paints and sanded beechwood.</p>
          </div>
          <div className="value-item">
            <span className="value-item__icon"><Puzzle size={20} strokeWidth={1.8} /></span>
            <h4>Montessori Inspired</h4>
            <p>Open-ended toys that build motor skills, logic, and creativity.</p>
          </div>
          <div className="value-item">
            <span className="value-item__icon"><Sparkles size={20} strokeWidth={1.8} /></span>
            <h4>Gift-Ready Packaging</h4>
            <p>Packed neatly in recyclable boxes ready for birthdays.</p>
          </div>
          <div className="value-item">
            <span className="value-item__icon"><Truck size={20} strokeWidth={1.8} /></span>
            <h4>Free Shipping ₹199+</h4>
            <p>Fast doorstep dispatch within 24 hours across India.</p>
          </div>
        </div>
      </section>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleQuickAdd}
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

export default Home;
