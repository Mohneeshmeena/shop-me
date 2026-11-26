import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { apiRequest } from '../services/api';
import BrandMark from '../components/BrandMark';
import './Login.scss';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/auth/login', 'POST', form);
      login(data.user, data.token);
      navigate('/shop');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paper-auth">
      <div className="paper-auth__visual">
        <Link to="/" className="auth-back-link">
          <ArrowLeft size={14} />
          <span>back to shop</span>
        </Link>

        <div className="auth-visual-inner">
          <div className="auth-dashed-box">
            <img
              src="/images/toys/toy-cars.jpg"
              alt="ShopMe Toy Co. wooden car carrier toy set"
            />
          </div>
          <h2>
            Making room for
            <br />
            wonder & joyful play.
          </h2>
          <p>Sign in to view your saved toy bag, track orders, and check out faster.</p>
        </div>
      </div>

      <div className="paper-auth__form-side">
        <div className="auth-card">
          <Link to="/" className="auth-brand-link" aria-label="ShopMe Toy Co.">
            <BrandMark size="sm" />
          </Link>

          <h1>Welcome back.</h1>
          <p className="auth-subtitle">Enter your details to open your ShopMe Toy Co. account.</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="field-group">
              <label htmlFor="login-email">email address</label>
              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="login-password">password</label>
              <div className="password-wrap">
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPass((p) => !p)}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-pill btn-pill--chartreuse auth-submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Log In'}
            </button>

            <p className="auth-switch">
              New to ShopMe Toy Co.? <Link to="/register">Create an account</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
