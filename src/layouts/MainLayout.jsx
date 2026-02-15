import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-2xl font-bold text-black">
              E-Shop
            </Link>

            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/products" className="text-black font-bold hover:text-blue-600 transition-colors">
                Products
              </Link>
              {user && (
                <>
                  <Link to="/orders" className="text-black font-bold hover:text-blue-600 transition-colors">
                    Orders
                  </Link>
                  {user.role === 'admin' && (
                    <>
                      <Link to="/admin" className="text-gray-700 hover:text-blue-600 transition-colors">
                        Dashboard
                      </Link>
                      <Link to="/admin/products" className="text-gray-700 hover:text-blue-600 transition-colors">
                        Manage Products
                      </Link>
                    </>
                  )}
                  <span className="text-black bg-yellow-400 px-3 py-1 rounded-lg font-medium ml-12">
                    Hi, {user.name || user.email}
                  </span>
                </>
              )}
            </nav>

            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <Link to="/wishlist">
                    <Button variant="secondary" size="sm">
                      Wishlist
                    </Button>
                  </Link>
                  <Button onClick={handleLogout} variant="secondary" size="sm">
                    Logout
                  </Button>
                </>
              ) : (
                <div className="space-x-2">
                  <Link to="/login">
                    <Button variant="secondary" size="sm">Login</Button>
                  </Link>
                  <Link to="/admin-login">
                    <Button variant="secondary" size="sm">Admin</Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm">Register</Button>
                  </Link>
                </div>
              )}

              <Link to="/cart" className="relative">
                <div className="text-gray-700 hover:text-blue-600 transition-colors">
                  🛒
                  {getItemCount() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {getItemCount()}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-800">
            © 2024 E-Shop. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;