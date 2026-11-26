import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { apiRequest } from '../services/api';
import BrandMark from '../components/BrandMark';
import './Register.scss';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await apiRequest('/auth/register', 'POST', form);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paper-auth paper-auth--register">
      <div className="paper-auth__visual">
        <Link to="/" className="auth-back-link">
          <ArrowLeft size={14} />
          <span>back to shop</span>
        </Link>

        <div className="auth-visual-inner">
          <div className="auth-dashed-box">
            <img
              src="/images/toys/plush-bunny.jpg"
              alt="Soft pastel plush friends on nursery shelf"
            />
          </div>
          <h2>
            Crafted for screen-free
            <br />
            childhood magic.
          </h2>
          <p>Create a free account for order tracking, buy toys, and free shipping over ₹199.</p>
        </div>
      </div>

      <div className="paper-auth__form-side">
        <div className="auth-card">
          <Link to="/" className="auth-brand-link" aria-label="ShopMe Toy Co.">
            <BrandMark size="sm" />
          </Link>

          <h1>Create account.</h1>
          <p className="auth-subtitle">The World of Joy and Happiness .</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="field-group">
              <label htmlFor="reg-name">full name</label>
              <input
                id="reg-name"
                type="text"
                name="name"
                placeholder="Mohneesh Meena"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="reg-email">email address</label>
              <input
                id="reg-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="reg-password">password</label>
              <input
                id="reg-password"
                type="password"
                name="password"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-pill btn-pill--chartreuse auth-submit"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
