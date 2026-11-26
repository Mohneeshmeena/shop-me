import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight } from 'lucide-react';
import { apiRequest } from '../services/api';
import WaveDivider from '../components/WaveDivider';
import { cleanText, formatPrice, isImageUrl } from '../utils/formatters';
import './Orders.scss';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const data = await apiRequest('/orders', 'GET', null, true);
      setOrders(Array.isArray(data) ? data : []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      await apiRequest(`/orders/${id}/cancel`, 'PUT', {}, true);
      fetchOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="paper-orders">
      <section className="paper-orders__banner">
        <div className="container">
          <p className="eyebrow-mono">ORDER ARCHIVE</p>
          <h1>Your toy box deliveries.</h1>
        </div>
      </section>

      <WaveDivider color="#FFA873" bgTop="#CFE5F3" bgBottom="#FFFFFF" height={20} />

      <div className="container paper-orders__body">
        {loading ? (
          <div className="orders-empty">
            <p className="eyebrow-mono">FETCHING YOUR ORDERS...</p>
          </div>
        ) : !orders.length ? (
          <div className="orders-empty">
            <div className="empty-icon">
              <Package size={28} strokeWidth={1.7} />
            </div>
            <h2>No orders placed yet.</h2>
            <p>Once you check out, you can track every wooden toy and plush parcel here.</p>
            <Link to="/shop" className="btn-pill btn-pill--chartreuse">
              <span>Start Shopping</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="orders-stack">
            {orders.map((order) => (
              <article className="order-card" key={order._id}>
                <div className="order-card__head">
                  <div>
                    <p className="order-ref">
                      ORDER <strong>#{order._id.slice(-8).toUpperCase()}</strong>
                    </p>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="order-right">
                    <span className={`order-badge is-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                    <span className="order-total">{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>

                <div className="order-card__items">
                  {order.products.slice(0, 3).map((p, idx) => (
                    <div className="order-mini" key={idx}>
                      <div className="order-mini__thumb">
                        {isImageUrl(p.image) ? (
                          <img src={p.image} alt={cleanText(p.name)} />
                        ) : (
                          <span>{p.image || '✎'}</span>
                        )}
                      </div>
                      <div>
                        <h4>{cleanText(p.name)}</h4>
                        <p>Qty: {p.quantity}</p>
                      </div>
                    </div>
                  ))}
                  {order.products.length > 3 && (
                    <span className="more-tag">+{order.products.length - 3} more</span>
                  )}
                </div>

                <div className="order-card__foot">
                  <Link to={`/orders/${order._id}`} className="btn-pill btn-pill--outline">
                    View Details
                  </Link>
                  {order.status === 'Pending' && (
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => handleCancel(order._id)}
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
