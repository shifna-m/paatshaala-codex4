import { useEffect, useState } from "react";
import { getWishlist, removeFromWishlist } from "../utils/wishlist";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Wishlist() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getWishlist());
  }, []);

  const removeItem = (id) => {
    removeFromWishlist(id);
    setItems(getWishlist());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-black mb-8">My Wishlist ❤️</h1>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💔</div>
          <p className="text-gray-700 text-lg">No items in your wishlist yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id} className="p-6">
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-black">
                    {item.name || item.title || item.productName || "Product"}
                  </h3>
                  {item.price && (
                    <p className="text-gray-700 mt-2">Price: ${item.price}</p>
                  )}
                </div>
                <button
                  onClick={() => removeItem(item.id ?? item._id ?? item.productId)}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
                >
                  Remove
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}