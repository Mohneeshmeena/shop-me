import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import BrandMark from './BrandMark';
import './Footer.scss';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="paper-footer">
      {/* 30% Light Blue Newsletter Bar */}
      <div className="paper-footer__newsletter">
        <div className="container paper-footer__newsletter-inner">
          <div>
            <span className="eyebrow-mono">THE PLAYROOM LETTER</span>
            <h3>New wooden toy drops, age guides & birthday gift ideas.</h3>
          </div>

          {subscribed ? (
            <div className="newsletter-done">
              <Check size={16} />
              <span>You&apos;re on the list — welcome to ShopMe Toy Co.</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="parent@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit" className="btn-pill btn-pill--orange">
                <span>Subscribe</span>
                <ArrowRight size={13} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Clean White Footer Columns */}
      <div className="paper-footer__main">
        <div className="container paper-footer__grid">
          <div className="paper-footer__brand-col">
            <Link to="/" aria-label="ShopMe Toy Co. Home">
              <BrandMark size="sm" />
            </Link>
            <p>
              Thoughtfully crafted kids toys, wooden vehicles, soft plush friends,
              and STEM building sets designed for imaginative, screen-free play.
            </p>
          </div>

          <div className="paper-footer__col">
            <h4>shop toys</h4>
            <ul>
              <li><Link to="/shop">shop all</Link></li>
              <li><Link to="/shop?category=Wooden%20Toys">wooden toys</Link></li>
              <li><Link to="/shop?category=Plush%20%26%20Cuddly">plush & cuddly</Link></li>
              <li><Link to="/shop?category=Building%20%26%20Blocks">building & blocks</Link></li>
              <li><Link to="/shop?category=Puzzles%20%26%20Games">puzzles & games</Link></li>
              <li><Link to="/shop?category=Pretend%20%26%20Music">pretend & music</Link></li>
            </ul>
          </div>

          <div className="paper-footer__col">
            <h4>account</h4>
            <ul>
              <li><Link to="/profile">my profile</Link></li>
              <li><Link to="/orders">track orders</Link></li>
              <li><Link to="/cart">shopping bag</Link></li>
              <li><Link to="/shop?category=Sale">gift deals</Link></li>
            </ul>
          </div>

          <div className="paper-footer__col">
            <h4>playroom promise</h4>
            <ul>
              <li>non-toxic child-safe paints</li>
              <li>free shipping over ₹199</li>
              <li>smooth rounded wood edges</li>
              <li>dispatched within 24 hrs</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Rule */}
      <div className="paper-footer__bottom">
        <div className="container paper-footer__bottom-inner">
          <span>© {CURRENT_YEAR} SHOPME TOY CO.</span>
          <span>MADE FOR CURIOUS LITTLE MINDS.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
