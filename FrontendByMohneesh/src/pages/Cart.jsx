import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Check } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { apiRequest } from '../services/api';
import WaveDivider from '../components/WaveDivider';
import {
  cleanText,
  formatPrice,
  isImageUrl,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/formatters';
import './Cart.scss';

const Cart = () => {
  const { cart, cartCount, updateQty, removeItem, fetchCart } = useContext(CartContext);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [address, setAddress] = useState({
    street: '42 Maple Desk Lane',
    city: 'Indore',
    pincode: '452001',
  });
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (acc, item) => acc + (item.product?.price || 0) * item.quantity,
    0
  );
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 49;
  const grandTotal = subtotal + shippingFee;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setError('');
    setPlacing(true);

    try {
      const productsPayload = cart.map((i) => ({
        product: i.product._id,
        name: cleanText(i.product.name),
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.image || '',
        size: i.size || 'Standard',
      }));

      await apiRequest(
        '/orders',
        'POST',
        { products: productsPayload, shippingAddress: address },
        true
      );

      await fetchCart();
      navigate('/orders');
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="paper-cart">
      <section className="paper-cart__banner">
        <div className="container">
          <p className="eyebrow-mono">YOUR TOY BAG</p>
          <h1>Ready to pack your playroom picks.</h1>
          <p className="banner-sub">
            {cartCount === 0
              ? 'Your toy bag is currently empty.'
              : `${cartCount} ${cartCount === 1 ? 'toy' : 'toys'} tucked in and ready for dispatch.`}
          </p>
        </div>
      </section>

      <WaveDivider color="#FFA873" bgTop="#CFE5F3" bgBottom="#FFFFFF" height={20} />

      <div className="container paper-cart__body">
        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty__icon">
              <ShoppingBag size={30} strokeWidth={1.7} />
            </div>
            <h2>Your toy bag is waiting.</h2>
            <p>Browse our wooden vehicles, plush friends, blocks, and puzzles.</p>
            <Link to="/shop" className="btn-pill btn-pill--orange">
              <span>Shop Kids Toys</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-col">
              <div className="shipping-meter">
                <div className="shipping-meter__text">
                  {remainingForFree === 0 ? (
                    <>
                      <Check size={15} />
                      <span>You&apos;ve unlocked <strong>FREE standard shipping</strong>!</span>
                    </>
                  ) : (
                    <span>
                      Add <strong>{formatPrice(remainingForFree)}</strong> more for free shipping.
                    </span>
                  )}
                </div>
                <div className="shipping-meter__bar">
                  <span style={{ width: `${freeProgress}%` }} />
                </div>
              </div>

              {cart.map((item) => {
                const name = cleanText(item.product?.name || 'Stationery Item');
                const brand = cleanText(item.product?.brand || 'ShopMe Paper Co.');
                const price = item.product?.price || 0;
                const hasImg = isImageUrl(item.product?.image);

                return (
                  <div className="cart-row" key={item._id}>
                    <div className="cart-row__thumb">
                      {hasImg ? (
                        <img src={item.product.image} alt={name} />
                      ) : (
                        <span>{item.product?.image || '✎'}</span>
                      )}
                    </div>

                    <div className="cart-row__info">
                      <span className="brand">{brand}</span>
                      <h3>{name}</h3>
                      <p className="unit">{formatPrice(price)} each</p>
                    </div>

                    <div className="cart-row__controls">
                      <div className="qty-box">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(item._id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQty(item._id, item.quantity + 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="line-price">{formatPrice(price * item.quantity)}</div>

                      <button
                        type="button"
                        className="remove-btn"
                        aria-label="Remove item"
                        onClick={() => removeItem(item._id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <form className="cart-summary" onSubmit={handleCheckout}>
              <h2>Order Summary</h2>
              <span className="summary-rule" />

              <div className="summary-lines">
                <div className="summary-line">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-line">
                  <span>Shipping</span>
                  <span className={shippingFee === 0 ? 'free-tag' : ''}>
                    {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="summary-line summary-line--total">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <div className="address-group">
                <h3>Delivery Details</h3>
                <input
                  type="text"
                  placeholder="Street address"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  required
                />
                <div className="two-col">
                  <input
                    type="text"
                    placeholder="City"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    required
                  />
                </div>
              </div>

              {error && <div className="cart-error">{error}</div>}

              <button
                type="submit"
                className="btn-pill btn-pill--chartreuse checkout-cta"
                disabled={placing}
              >
                {placing ? 'Placing Order...' : `Checkout • ${formatPrice(grandTotal)}`}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
