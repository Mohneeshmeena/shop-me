import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { apiRequest } from '../services/api';
import WaveDivider from '../components/WaveDivider';
import { cleanText, formatPrice, isImageUrl } from '../utils/formatters';
import './OrderDetail.scss';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    apiRequest(`/orders/${id}`, 'GET', null, true)
      .then(setOrder)
      .catch(() => navigate('/orders'));
  }, [id, navigate]);

  if (!order) {
    return (
      <div className="paper-order-detail">
        <div className="container paper-order-detail__loading">
          <p className="eyebrow-mono">LOADING ORDER DETAILS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-order-detail">
      <section className="paper-order-detail__banner">
        <div className="container">
          <Link to="/orders" className="back-link">
            <ArrowLeft size={14} />
            <span>back to orders</span>
          </Link>

          <div className="banner-title-row">
            <h1>Order #{order._id.slice(-8).toUpperCase()}</h1>
            <span className={`order-badge is-${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>
        </div>
      </section>

      <WaveDivider color="#FFA873" bgTop="#CFE5F3" bgBottom="#FFFFFF" height={20} />

      <div className="container paper-order-detail__body">
        <div className="detail-grid">
          <div className="detail-card">
            <h3>Items ({order.products.length})</h3>
            {order.products.map((p, i) => (
              <div className="detail-row" key={i}>
                <div className="detail-row__thumb">
                  {isImageUrl(p.image) ? (
                    <img src={p.image} alt={cleanText(p.name)} />
                  ) : (
                    <span>{p.image || '✎'}</span>
                  )}
                </div>
                <div className="detail-row__info">
                  <h4>{cleanText(p.name)}</h4>
                  <p>
                    {formatPrice(p.price)} × {p.quantity}
                  </p>
                </div>
                <div className="detail-row__sum">{formatPrice(p.price * p.quantity)}</div>
              </div>
            ))}
          </div>

          <div className="detail-side">
            <div className="detail-card">
              <h3>Order Summary</h3>
              <div className="sum-line">
                <span>Subtotal</span>
                <span>{formatPrice(order.totalAmount)}</span>
              </div>
              <div className="sum-line">
                <span>Shipping</span>
                <span className="free-text">FREE</span>
              </div>
              <div className="sum-line sum-line--total">
                <span>Total</span>
                <span>{formatPrice(order.totalAmount)}</span>
              </div>
            </div>

            <div className="detail-card">
              <h3>Shipping Address</h3>
              <p className="detail-meta">
                {order.shippingAddress?.street}
                <br />
                {order.shippingAddress?.city} - {order.shippingAddress?.pincode}
              </p>
            </div>

            <div className="detail-card">
              <h3>Order Info</h3>
              <p className="detail-meta">
                <strong>ID:</strong> {order._id}
                <br />
                <strong>Placed:</strong> {new Date(order.createdAt).toLocaleString()}
                <br />
                <strong>Payment:</strong> Cash on Delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
