import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Check } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { apiRequest } from '../services/api';
import WaveDivider from '../components/WaveDivider';
import './Profile.scss';

const Profile = () => {
  const { user, login, logout } = useContext(AuthContext);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', email: user.email || '', password: '' });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    setSaving(true);
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password.trim()) payload.password = form.password;
      const data = await apiRequest('/auth/profile', 'PUT', payload, true);
      const token = localStorage.getItem('token');
      const updatedUser = {
        ...user,
        name: data.name || form.name,
        email: data.email || form.email,
      };
      login(updatedUser, token);
      setForm((prev) => ({ ...prev, password: '' }));
      setMessage('Account details updated.');
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="paper-profile">
      <section className="paper-profile__banner">
        <div className="profile-avatar">
          <User size={26} strokeWidth={1.8} />
        </div>
        <p className="eyebrow-mono">ACCOUNT SETTINGS</p>
        <h1>Hello, {user?.name?.split(' ')[0] || 'friend'}.</h1>
      </section>

      <WaveDivider color="#FFA873" bgTop="#CFE5F3" bgBottom="#FFFFFF" height={20} />

      <div className="container paper-profile__body">
        <div className="profile-card">
          {message && (
            <div className={`profile-alert ${isError ? 'is-error' : ''}`}>
              {!isError && <Check size={15} />}
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleUpdate}>
            <div className="field-group">
              <label htmlFor="prof-name">full name</label>
              <input
                id="prof-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="prof-email">email address</label>
              <input
                id="prof-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="prof-pass">new password (optional)</label>
              <input
                id="prof-pass"
                type="password"
                placeholder="Leave blank to keep current password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <div className="profile-actions">
              <button
                type="submit"
                className="btn-pill btn-pill--chartreuse"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                className="btn-pill btn-pill--outline"
                onClick={handleLogout}
              >
                <LogOut size={14} />
                <span>Log Out</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
