import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api } from "../services/api";
import Card from "../components/Card";
import Button from "../components/Button";
import Loader from "../components/Loader";
import WishlistButton from "../components/WishlistButton";



const Products = () => {
  
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedRating, setSelectedRating] = useState("");
  const [categories, setCategories] = useState([]);

  const category = searchParams.get("category");

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [category]);

  useEffect(() => {
    applyFilters();
  }, [products, selectedCategory, selectedPrice, selectedRating]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let response;

      if (category) {
        response = await api.getProductsByCategory(category);
      } else {
        response = await api.getProducts();
      }

      setProducts(response.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.getCategories();
      setCategories(response.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      // Fallback: extract categories from current products if API fails
      const uniqueCategories = [...new Set(products.map(p => p.category).filter(Boolean))];
      setCategories(uniqueCategories);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Filter by selected category if not already filtered
    if (selectedCategory && !category) {
      filtered = filtered.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Filter by price
    if (selectedPrice) {
      if (selectedPrice === "0-50") {
        filtered = filtered.filter((p) => p.price <= 50);
      } else if (selectedPrice === "50-100") {
        filtered = filtered.filter((p) => p.price > 50 && p.price <= 100);
      } else if (selectedPrice === "100-200") {
        filtered = filtered.filter((p) => p.price > 100 && p.price <= 200);
      } else if (selectedPrice === "200+") {
        filtered = filtered.filter((p) => p.price > 200);
      }
    }

    // Filter by rating
    if (selectedRating) {
      filtered = filtered.filter((p) => p.rating?.rate >= parseFloat(selectedRating));
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat) {
      setSearchParams({ category: cat });
    } else {
      setSearchParams({});
    }
  };

  const resetFilters = () => {
    setSelectedCategory("");
    setSelectedPrice("");
    setSelectedRating("");
    setSearchParams({});
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }



const searchedProducts = filteredProducts.filter((product) => {
  if (!searchTerm) return true;

  return product?.name
    ?.toLowerCase()
    .includes(searchTerm.toLowerCase());
});



  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
      {/* Search Bar */}
     <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full mb-6 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
        <h1 className="text-3xl font-bold text-black mb-2">
          {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products` : "All Products"}
        </h1>
        <p className="text-gray-700">Browse our collection of quality products</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Filter Sidebar */}
        <div className="md:col-span-1">
          <Card className="p-6 h-fit sticky top-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-black">Filters</h3>
              <button
                onClick={resetFilters}
                className="text-sm text-blue-600 hover:text-blue-700 underline"
              >
                Reset
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-semibold text-black mb-3">Category</h4>
              <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value=""
                    checked={!selectedCategory && !category}
                    onChange={() => handleCategoryChange("")}
                    className="w-4 h-4"
                  />
                  <span className="ml-2 text-gray-700">All Categories</span>
                </label>
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={selectedCategory === cat}
                      onChange={() => handleCategoryChange(cat)}
                      className="w-4 h-4"
                    />
                    <span className="ml-2 text-gray-700 capitalize">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <h4 className="font-semibold text-black mb-3">Price Range</h4>
              <div className="space-y-2">
                {[
                  { value: "", label: "All Prices" },
                  { value: "0-50", label: "$0 - $50" },
                  { value: "50-100", label: "$50 - $100" },
                  { value: "100-200", label: "$100 - $200" },
                  { value: "200+", label: "$200+" },
                ].map((option) => (
                  <label key={option.value} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      value={option.value}
                      checked={selectedPrice === option.value}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="ml-2 text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <h4 className="font-semibold text-black mb-3">Rating</h4>
              <div className="space-y-2">
                {[
                  { value: "", label: "All Ratings" },
                  { value: "4", label: "4⭐ & above" },
                  { value: "3", label: "3⭐ & above" },
                  { value: "2", label: "2⭐ & above" },
                ].map((option) => (
                  <label key={option.value} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      value={option.value}
                      checked={selectedRating === option.value}
                      onChange={(e) => setSelectedRating(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="ml-2 text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Products Grid */}
        <div className="md:col-span-4">
          {searchedProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-700 text-lg">No products found matching your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchedProducts.map((product) => (
                <Link key={product._id} to={`/products/${product._id}`}>
                  <Card className="p-4 h-full hover:shadow-lg transition-shadow">
                    <WishlistButton product={product} />
                    <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-4"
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
                      <span className="text-sm text-gray-600">Stock: {product.stock}</span>
                    </div>
                    <Button className="w-full mt-4" size="sm">
                      View Details
                    </Button>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;