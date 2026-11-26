import { useEffect, useState } from 'react';
import { X, Minus, Plus, ShoppingBag, Check, Package } from 'lucide-react';
import { cleanText, formatPrice, isImageUrl } from '../utils/formatters';
import './ProductModal.scss';

const ProductModal = ({ product, onClose, onAddToCart }) => {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?._id]);

  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const name = cleanText(product.name);
  const brand = cleanText(product.brand || 'ShopMe Toy Co.');
  const hasImg = isImageUrl(product.image);
  const hasDiscount =
    product.originalPrice && Number(product.originalPrice) > Number(product.price);

  return (
    <div
      className="paper-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={name}
      onClick={onClose}
    >
      <div className="paper-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="paper-modal__close"
          onClick={onClose}
          aria-label="Close product preview"
        >
          <X size={18} />
        </button>

        <div className="paper-modal__media">
          {hasImg ? (
            <img src={product.image} alt={name} />
          ) : (
            <span className="paper-modal__fallback">{product.image || '✎'}</span>
          )}
        </div>

        <div className="paper-modal__body">
          <div className="paper-modal__meta-row">
            <span className="paper-modal__cat">{product.category}</span>
            <span className="paper-modal__brand">{brand}</span>
          </div>

          <h2>{name}</h2>
          <span className="paper-modal__rule" />

          <div className="paper-modal__prices">
            <span className="now">{formatPrice(product.price)}</span>
            {hasDiscount && (
              <span className="was">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          {product.specs && (
            <p className="paper-modal__specs">
              <Package size={14} />
              <span>{product.specs}</span>
            </p>
          )}

          <p className="paper-modal__desc">
            {product.description ||
              'Thoughtfully crafted kids toy designed for safe, screen-free creative play.'}
          </p>

          <div className="paper-modal__stock">
            <Check size={14} />
            <span>
              In stock ({product.stock || 20} available) • Ships within 24 hours
            </span>
          </div>

          <div className="paper-modal__footer">
            <div className="paper-modal__qty">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock || 20, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="btn-pill btn-pill--chartreuse paper-modal__cta"
              onClick={() => {
                onAddToCart(product, qty);
                onClose();
              }}
            >
              <ShoppingBag size={14} />
              <span>Add to Bag • {formatPrice(product.price * qty)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
