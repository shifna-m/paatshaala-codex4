import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    // Mock stats
    setStats({
      totalProducts: 20,
      totalUsers: 20,
      totalOrders: 45,
      totalRevenue: 12500
    });
  }, []);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-gray-700">Access denied. Admin only.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-black mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-6 text-center">
            <div className="text-3xl mb-2">📦</div>
            <h3 className="text-2xl font-bold text-black">
              {stats.totalProducts}
            </h3>
            <p className="text-gray-700">Total Products</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6 text-center">
            <div className="text-3xl mb-2">👥</div>
            <h3 className="text-2xl font-bold text-black">
              {stats.totalUsers}
            </h3>
            <p className="text-gray-700">Total Users</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6 text-center">
            <div className="text-3xl mb-2">🛒</div>
            <h3 className="text-2xl font-bold text-black">
              {stats.totalOrders}
            </h3>
            <p className="text-gray-700">Total Orders</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-6 text-center">
            <div className="text-3xl mb-2">💰</div>
            <h3 className="text-2xl font-bold text-black">
              ${stats.totalRevenue.toLocaleString()}
            </h3>
            <p className="text-gray-700">Total Revenue</p>
          </Card>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-black mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p className="text-gray-700">New user registered</p>
              <span className="text-sm text-gray-600">2 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-gray-700">Order #123 completed</p>
              <span className="text-sm text-gray-600">4 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <p className="text-gray-700">Product updated</p>
              <span className="text-sm text-gray-600">1 day ago</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-black mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/admin/products')}
              className="w-full text-left p-3 bg-blue-400 rounded-lg hover:bg-blue-500 transition-colors">
              <p className="font-medium text-black">Add New Product</p>
              <p className="text-sm text-black">Create a new product listing</p>
            </button>
            <button
              onClick={() => navigate('/admin/orders')}
              className="w-full text-left p-3 bg-green-400 rounded-lg hover:bg-green-500 transition-colors">
              <p className="font-medium text-black">Manage Orders</p>
              <p className="text-sm text-black">View and update order status</p>
            </button>
            <button
              onClick={() => navigate('/admin/users')}
              className="w-full text-left p-3 bg-purple-400 rounded-lg hover:bg-purple-500 transition-colors">
              <p className="font-medium text-black">User Management</p>
              <p className="text-sm text-black">Manage user accounts</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;