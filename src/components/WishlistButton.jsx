import { useState, useEffect } from "react";
import {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  getProductId,
} from "../utils/wishlist";

export default function WishlistButton({ product }) {
  const id = getProductId(product);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLiked(isInWishlist(id));
  }, [id]);

  const toggleWishlist = () => {
    if (!id) return;
    if (liked) removeFromWishlist(id);
    else addToWishlist(product);
    setLiked(!liked);
  };

  return (
    <button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist();
  }}
  style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px" }}
  title="Wishlist"
>
  {liked ? "❤️" : "🤍"}
</button>
  );
}