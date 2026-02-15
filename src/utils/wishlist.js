const KEY = "wishlist_items";

const getId = (p) => p?.id ?? p?._id ?? p?.productId;

export const getWishlist = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const addToWishlist = (product) => {
  const items = getWishlist();
  const id = getId(product);
  if (!id) return; // safety

  const exists = items.some((p) => getId(p) === id);
  if (!exists) {
    localStorage.setItem(KEY, JSON.stringify([...items, product]));
  }
};

export const removeFromWishlist = (id) => {
  const items = getWishlist().filter((p) => getId(p) !== id);
  localStorage.setItem(KEY, JSON.stringify(items));
};

export const isInWishlist = (id) => {
  return getWishlist().some((p) => getId(p) === id);
};

export const getProductId = getId; // export helpers