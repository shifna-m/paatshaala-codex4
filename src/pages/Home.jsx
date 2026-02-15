import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import Button from '../components/Button';
import Card from '../components/Card';
import WishlistButton from '../components/WishlistButton';

const Home = () => {
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    const fetchLatestProducts = async () => {
      try {
        const response = await api.getProducts();
        // Get last 4 products
        const products = response.data || [];
        setLatestProducts(products.slice(-4).reverse());
      } catch (error) {
        console.error("Failed to fetch latest products", error);
      }
    };
    fetchLatestProducts();
  }, []);
  return (
    <div className="min-h-screen">
      {/* Hero Section with Exclusive Advertisement */}
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold text-sm mb-6">
                🔥 EXCLUSIVE OFFER - LIMITED TIME
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Premium Collection
                <span className="block text-yellow-400">50% OFF</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Discover our exclusive premium products with unbeatable discounts.
                Quality guaranteed, satisfaction assured.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8">
                    Shop Exclusive Deals
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="secondary" size="lg" className="bg-yellow-400 text-black hover:bg-yellow-500 font-semibold">
                    Join Premium Club
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
                alt="Exclusive Premium Products"
                className="rounded-lg shadow-2xl w-full h-80 object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold text-lg">
                SAVE 50%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black mb-4">Latest Arrivals</h2>
          <p className="text-gray-700 text-lg">Check out our newest additions</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestProducts.map((product) => (
            <Link key={product._id} to={`/products/${product._id}`} className="group">
              <Card className="p-4 h-full hover:shadow-lg transition-shadow">
                <WishlistButton product={product} />
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="font-semibold text-black text-sm mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-gray-700 text-sm mb-3 capitalize">
                  {product.category}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-black">
                    ${product.price}
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800">
              View All Products
            </Button>
          </Link>
        </div>
      </div>

      {/* Exclusive Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black mb-4">Exclusive Categories</h2>
          <p className="text-gray-700 text-lg">Handpicked collections just for you</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link to="/products?category=electronics" className="group">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop"
                alt="Electronics"
                className="w-full h-32 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold text-black mb-2">Electronics</h3>
              <p className="text-gray-700">Latest gadgets & tech</p>
              <div className="mt-2 text-sm text-blue-600 font-medium">Shop Now →</div>
            </Card>
          </Link>

          <Link to="/products?category=Jewellery" className="group">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=200&fit=crop"
                alt="Jewellery"
                className="w-full h-32 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold text-black mb-2">Jewellery</h3>
              <p className="text-gray-700">Premium accessories</p>
              <div className="mt-2 text-sm text-blue-600 font-medium">Shop Now →</div>
            </Card>
          </Link>

          <Link to="/products?category=Men's Fashion" className="group">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop"
                alt="Men's Fashion"
                className="w-full h-32 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold text-black mb-2">Men's Fashion</h3>
              <p className="text-gray-700">Style & comfort</p>
              <div className="mt-2 text-sm text-blue-600 font-medium">Shop Now →</div>
            </Card>
          </Link>

          <Link to="/products?category=Women's Fashion" className="group">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=200&fit=crop"
                alt="Women's Fashion"
                className="w-full h-32 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold text-black mb-2">Women's Fashion</h3>
              <p className="text-gray-700">Elegant & trendy</p>
              <div className="mt-2 text-sm text-blue-600 font-medium">Shop Now →</div>
            </Card>
          </Link>
        </div>

        {/* Special Promotion Banner */}
        <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-8 text-white mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">🎁 Special Launch Offer</h3>
              <p className="text-xl mb-6 text-green-100">
                Get FREE premium membership with your first purchase over $100
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-white text-green-600 px-3 py-1 rounded-full text-sm font-medium">Free Shipping</span>
                <span className="bg-white text-green-600 px-3 py-1 rounded-full text-sm font-medium">Premium Support</span>
                <span className="bg-white text-green-600 px-3 py-1 rounded-full text-sm font-medium">Exclusive Deals</span>
              </div>
              <Link to="/products">
                <Button className="bg-green-600 text-white hover:bg-green-700 font-semibold">
                  Claim Your Free Membership
                </Button>
              </Link>
            </div>
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop"
                alt="Special Offer"
                className="rounded-lg shadow-lg mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Wishlist Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-black mb-2">Your Wishlist</h2>
            <p className="text-gray-700 text-lg">Save your favorite items for later</p>
          </div>
          <Card className="p-8 bg-gradient-to-r from-pink-50 to-red-50">
            <div className="text-center">
              <div className="text-6xl mb-4">❤️</div>
              <h3 className="text-2xl font-bold text-black mb-4">Save Items to Your Wishlist</h3>
              <p className="text-gray-700 mb-6 text-lg">
                Click the heart icon on any product to add it to your wishlist and keep track of your favorite items.
              </p>
              <Link to="/wishlist">
                <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8">
                  View My Wishlist
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Why Choose Us Section */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2 text-black">Free Shipping</h3>
            <p className="text-gray-700">Free shipping on orders over $50</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2 text-black">Secure Payment</h3>
            <p className="text-gray-700">100% secure payment processing</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl mb-4">↩️</div>
            <h3 className="text-xl font-semibold mb-2 text-black">Easy Returns</h3>
            <p className="text-gray-700">30-day return policy</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;