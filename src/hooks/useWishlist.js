import { useCallback, useEffect, useState } from "react";

const WISHLIST_KEY = "thendral_organics_wishlist_v1";

function loadStoredWishlist() {
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function useWishlist() {
  const [wishlistIds, setWishlistIds] = useState(loadStoredWishlist);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [wishlistIds]);

  const toggleWishlist = useCallback((id) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setWishlistIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  return {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
  };
}
