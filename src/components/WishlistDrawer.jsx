import { useEffect } from "react";
import { FALLBACK_PRODUCT_IMAGE, assetUrl, formatPrice, handleImageError } from "../utils.js";

export default function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onRemove,
  onAddToCart,
  onClear,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Saved wishlist"
      >
        <div className="drawer-header">
          <div>
            <h2>Saved Wishlist</h2>
            <p className="drawer-subtitle">
              {items.length} {items.length === 1 ? "item" : "items"} saved
            </p>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close wishlist"
          >
            ×
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <h3>Your wishlist is empty</h3>
              <p>Tap the heart icon on any product card to save staples for later.</p>
              <a href="#products" className="btn-primary" onClick={onClose}>
                Explore Products
              </a>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={assetUrl(item.image || FALLBACK_PRODUCT_IMAGE)}
                    alt={item.name}
                    className="cart-item-img"
                    width="68"
                    height="68"
                    onError={handleImageError}
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <h3>{item.name}</h3>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name} from wishlist`}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="cart-item-meta">
                      {item.weight ? `${item.weight} · ` : ""}
                      {formatPrice(item.price)}
                    </p>
                    <div className="cart-item-bottom">
                      <span className={`stock-label ${item.inStock ? "in-stock" : "out-of-stock"}`}>
                        {item.inStock ? "In stock" : "Out of stock"}
                      </span>
                      <button
                        type="button"
                        className="btn-primary wishlist-add-btn"
                        disabled={!item.inStock}
                        onClick={() => onAddToCart(item, 1)}
                      >
                        {item.inStock ? "Add to Cart" : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <button type="button" className="btn-text" onClick={onClear}>
              Clear Wishlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
