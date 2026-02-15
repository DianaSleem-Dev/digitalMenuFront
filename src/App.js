
import  { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './constants.js';
import { MenuView } from './views/MenuView.js';
import { LoginView } from './views/LoginView.js';
import { AdminDashboard } from './views/AdminDashboard.js';

const App = () => {
  const [view, setView] = useState('MENU');
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('bistro_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('bistro_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    localStorage.setItem('bistro_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('bistro_categories', JSON.stringify(categories));
  }, [categories]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('MENU');
  };

  return (
    <div className="min-h-screen">
      {view === 'MENU' && (
        <MenuView 
          products={products} 
          categories={categories} 
          onAdminClick={() => setView('LOGIN')}
        />
      )}
      {view === 'LOGIN' && (
        <LoginView 
          onBack={() => setView('MENU')} 
          onSuccess={handleLogin} 
        />
      )}
      {view === 'DASHBOARD' && isAuthenticated && (
        <AdminDashboard 
          products={products} 
          categories={categories}
          setProducts={setProducts}
          setCategories={setCategories}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
};

export default App;
