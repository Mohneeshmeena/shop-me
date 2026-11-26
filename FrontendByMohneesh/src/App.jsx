import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from './context/AuthContext';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';

function App() {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  const [showSplash, setShowSplash] = useState(true);
  const [exitingSplash, setExitingSplash] = useState(false);

  useEffect(() => {
    if (loading) return undefined;
    const exitTimer = window.setTimeout(() => setExitingSplash(true), 780);
    const hideTimer = window.setTimeout(() => setShowSplash(false), 1400);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [loading]);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash, location.search]);

  return (
    <div className="app">
      {showSplash && <LoadingScreen exiting={exitingSplash} />}
      {!isAuthPage && <Header />}
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/shop" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/shop" />} />
          <Route path="/cart" element={user ? <Cart /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
          <Route path="/orders/:id" element={user ? <OrderDetail /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;
