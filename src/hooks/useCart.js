import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "thendral_organics_cart_v1";

function loadStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.price === "number" &&
        typeof item.qty === "number" &&
        item.qty > 0
    );
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState(loadStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [items]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || !product.inStock) {
      return false;
    }
    const safeQty = Math.max(1, Math.floor(Number(quantity) || 1));

    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + safeQty } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          weight: product.weight || "",
          category: product.category || "",
          price: product.price,
          image: product.image || "",
          qty: safeQty,
        },
      ];
    });

    return true;
  }, []);

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, nextQty) => {
    const normalized = Math.floor(Number(nextQty) || 0);
    if (normalized <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: normalized } : item))
    );
  }, []);

  const incrementQty = useCallback((id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  }, []);

  const decrementQty = useCallback((id) => {
    setItems((prev) =>
      prev.flatMap((item) => {
        if (item.id !== id) return [item];
        if (item.qty <= 1) return [];
        return [{ ...item, qty: item.qty - 1 }];
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  return {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQty,
    decrementQty,
    clearCart,
    count,
    total,
  };
}
