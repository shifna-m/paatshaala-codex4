import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.getProduct(id);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
    setShowToast(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-gray-700">Product not found.</p>
      </div>
    );
  }

  // Use product image (backend only has one)
  const images = [product.image || '/placeholder.png'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {showToast && (
        <Toast
          message="Item added to cart"
          type="success"
          onClose={() => setShowToast(false)}
          duration={3000}
        />
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div>
          <img
            src={images[selectedImage]}
            alt={product.title}
            className="w-full h-96 object-contain bg-white rounded-lg mb-4"
          />
          <div className="grid grid-cols-4 gap-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square bg-white rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-black mb-4">
            {product.name}
          </h1>

          <p className="text-gray-700 mb-4 capitalize">
            Category: {product.category || 'Uncategorized'}
          </p>

          <div className="flex items-center justify-between mb-6">
            <p className="text-4xl font-bold text-black">
              ${product.price}
            </p>
            <p className="text-gray-600">
              Stock: <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>{product.stock}</span>
            </p>
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">
            {product.description || 'No description available'}
          </p>

          <div className="space-y-4">
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="w-full"
            >
              Add to Cart
            </Button>

            <Link to="/products" className="block">
              <Button variant="secondary" size="lg" className="w-full">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;