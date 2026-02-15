import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const AdminAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const API_BASE = 'http://localhost:5001/api';

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    adminCode: ''
  });

  const handleLoginChange = (e) => {
    setLoginData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSignupChange = (e) => {
    setSignupData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        email: loginData.email,
        password: loginData.password
      });

      if (response.data.success) {
        const userData = response.data.user;
        if (userData.role === 'admin') {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify(userData));
          navigate('/admin');
        } else {
          setError('Admin access required');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }

    setLoading(false);
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (signupData.password !== signupData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (!signupData.adminCode) {
      setError('Admin code is required');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE}/auth/admin-register`, {
        name: signupData.name,
        email: signupData.email,
        password: signupData.password,
        adminCode: signupData.adminCode
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        navigate('/admin');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Invalid admin code or email already exists.');
    }

    setLoading(false);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setLoginData({ email: '', password: '' });
    setSignupData({ name: '', email: '', password: '', confirmPassword: '', adminCode: '' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-black">Admin Access</h2>
            <p className="text-gray-700 mt-2">
              {isLogin ? 'Sign in to your account' : 'Create your admin account'}
            </p>
          </div>

          {/* Login Form */}
          {isLogin && (
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              <Input
                label="Email"
                name="email"
                type="email"
                value={loginData.email}
                onChange={handleLoginChange}
                required
                placeholder="Enter your admin email"
              />

              <Input
                label="Password"
                name="password"
                type="password"
                value={loginData.password}
                onChange={handleLoginChange}
                required
                placeholder="Enter your password"
              />

              {error && (
                <p className="text-red-600 text-sm">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          )}

          {/* Signup Form */}
          {!isLogin && (
            <form onSubmit={handleSignupSubmit} className="space-y-6">
              <Input
                label="Full Name"
                name="name"
                value={signupData.name}
                onChange={handleSignupChange}
                required
                placeholder="Enter your full name"
              />

              <Input
                label="Email"
                name="email"
                type="email"
                value={signupData.email}
                onChange={handleSignupChange}
                required
                placeholder="Enter your email"
              />

              <Input
                label="Password"
                name="password"
                type="password"
                value={signupData.password}
                onChange={handleSignupChange}
                required
                placeholder="Create a password"
              />

              <Input
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={signupData.confirmPassword}
                onChange={handleSignupChange}
                required
                placeholder="Confirm your password"
              />

              <Input
                label="Admin Code"
                name="adminCode"
                type="password"
                value={signupData.adminCode}
                onChange={handleSignupChange}
                required
                placeholder="Enter admin code"
              />

              {error && (
                <p className="text-red-600 text-sm">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Creating account...' : 'Create Admin Account'}
              </Button>
            </form>
          )}

          {/* Toggle between login and signup */}
          <div className="mt-6 text-center">
            <p className="text-gray-700">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={toggleMode}
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Demo Credentials:</strong><br />
              {isLogin ? (
                <>
                  Email: admin@example.com<br />
                  Password: admin
                </>
              ) : (
                <>
                  Admin Code: admin123<br />
                  (Use any email & password)
                </>
              )}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminAuth;
