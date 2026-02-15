import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';

const AdminOrders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const [editData, setEditData] = useState({
    status: '',
    paymentStatus: '',
    notes: ''
  });

  const API_BASE = 'http://localhost:5001/api';

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_BASE}/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data || []);
    } catch (err) {
      setError('Failed to fetch orders');
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (order) => {
    setEditingId(order._id);
    setEditData({
      status: order.status || 'pending',
      paymentStatus: order.paymentStatus || 'pending',
      notes: order.notes || ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async (orderId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${API_BASE}/orders/${orderId}`,
        editData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrders(orders.map(o => o._id === orderId ? response.data.order : o));
      setEditingId(null);
      setToastMessage('Order updated successfully');
      setToastType('success');
      setShowToast(true);
    } catch (err) {
      setToastMessage('Failed to update order');
      setToastType('error');
      setShowToast(true);
      console.error('Error updating order:', err);
    }
  };

  const handleCancel = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(
          `${API_BASE}/orders/${orderId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(orders.map(o => o._id === orderId ? { ...o, status: 'cancelled' } : o));
        setToastMessage('Order cancelled successfully');
        setToastType('success');
        setShowToast(true);
      } catch (err) {
        setToastMessage('Failed to cancel order');
        setToastType('error');
        setShowToast(true);
        console.error('Error cancelling order:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
          duration={3000}
        />
      )}

      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Manage Orders</h1>
          <p className="text-gray-700">Update and manage customer orders</p>
        </div>
        <Button onClick={fetchOrders} className="bg-gray-800 hover:bg-black text-white">
          Refresh Orders
        </Button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <Card className="p-6 text-center">
          <p className="text-gray-700 text-lg">No orders found</p>
        </Card>
      ) : (
        <div className="grid gap-6">
          {orders.map((order) => (
            <Card key={order._id} className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Order #{order._id.slice(-8)}</h3>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Customer:</strong> {order.userId?.name || 'Unknown'}</p>
                    <p><strong>Email:</strong> {order.userId?.email || 'N/A'}</p>
                    <p><strong>Amount:</strong> ${order.totalAmount?.toFixed(2) || 0}</p>
                    <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-black mb-3">Shipping Address</h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>{order.shippingAddress?.fullName}</p>
                    <p>{order.shippingAddress?.address}</p>
                    <p>{order.shippingAddress?.city}, {order.shippingAddress?.zipCode}</p>
                    <p>{order.shippingAddress?.country}</p>
                    <p className="mt-2"><strong>Phone:</strong> {order.shippingAddress?.phone}</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6 pb-6 border-b">
                <h4 className="font-semibold text-black mb-3">Items</h4>
                <div className="space-y-2">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm text-gray-700">
                      <span>{item.name} x {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Edit Form */}
              {editingId === order._id ? (
                <div className="space-y-4 mb-4 p-4 bg-blue-50 rounded-lg">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Order Status</label>
                    <select
                      name="status"
                      value={editData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Payment Status</label>
                    <select
                      name="paymentStatus"
                      value={editData.paymentStatus}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="failed">Failed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Notes</label>
                    <textarea
                      name="notes"
                      value={editData.notes}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      rows="3"
                      placeholder="Add order notes..."
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleSave(order._id)}
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Save Changes
                    </Button>
                    <Button
                      onClick={() => setEditingId(null)}
                      size="sm"
                      variant="secondary"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-700"><strong>Order Status:</strong></p>
                    <p className={`font-semibold ${order.status === 'delivered' ? 'text-green-600' :
                        order.status === 'cancelled' ? 'text-red-600' :
                          order.status === 'shipped' ? 'text-blue-600' : 'text-yellow-600'
                      }`}>
                      {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700"><strong>Payment Status:</strong></p>
                    <p className={`font-semibold ${order.paymentStatus === 'completed' ? 'text-green-600' :
                        order.paymentStatus === 'failed' ? 'text-red-600' : 'text-yellow-600'
                      }`}>
                      {order.paymentStatus?.charAt(0).toUpperCase() + order.paymentStatus?.slice(1)}
                    </p>
                  </div>
                </div>
              )}

              {order.notes && (
                <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-700"><strong>Notes:</strong> {order.notes}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                {editingId !== order._id && (
                  <>
                    <Button
                      onClick={() => handleEditClick(order)}
                      size="sm"
                      className="bg-blue-500 hover:bg-blue-600"
                    >
                      Edit Order
                    </Button>
                    {order.status !== 'cancelled' && (
                      <Button
                        onClick={() => handleCancel(order._id)}
                        size="sm"
                        className="bg-red-500 hover:bg-red-600"
                      >
                        Cancel Order
                      </Button>
                    )}
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
