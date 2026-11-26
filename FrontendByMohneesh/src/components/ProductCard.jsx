import { ShoppingBag, Eye } from 'lucide-react';
import { cleanText, formatPrice, isImageUrl } from '../utils/formatters';
import './ProductCard.scss';

const ProductCard = ({ product, onQuickAdd, onQuickView, index = 0 }) => {
  const name = cleanText(product.name);
  const hasImg = isImageUrl(product.image);
  const hasDiscount =
    product.originalPrice && Number(product.originalPrice) > Number(product.price);
  const discountPct = hasDiscount
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article
      className="paper-card"
      style={{ '--stagger': `${Math.min(index, 7) * 55}ms` }}
    >
      <div className="paper-card__media" onClick={() => onQuickView?.(product)}>
        {hasImg ? (
          <img
            src={product.image}
            alt={name}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="paper-card__fallback">{product.image || '✎'}</span>
        )}

        {(product.tag || hasDiscount) && (
          <span className={`paper-card__badge ${hasDiscount ? 'is-sale' : ''}`}>
            {hasDiscount ? `-${discountPct}%` : product.tag}
          </span>
        )}

        <div className="paper-card__actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="paper-card__quick-view"
            onClick={() => onQuickView?.(product)}
            aria-label={`Quick view ${name}`}
          >
            <Eye size={14} strokeWidth={2} />
            <span>View</span>
          </button>
          <button
            type="button"
            className="paper-card__add-btn"
            onClick={() => onQuickAdd?.(product)}
            aria-label={`Add ${name} to bag`}
          >
            <ShoppingBag size={14} strokeWidth={2} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      <div className="paper-card__meta">
        <button
          type="button"
          className="paper-card__title"
          onClick={() => onQuickView?.(product)}
        >
          {name}
        </button>

        <span className="paper-card__rule" aria-hidden="true" />

        <div className="paper-card__pricing">
          <span className="paper-card__price">{formatPrice(product.price)}</span>
          {hasDiscount && (
            <span className="paper-card__original">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
