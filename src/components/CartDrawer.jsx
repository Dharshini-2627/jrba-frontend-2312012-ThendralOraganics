import { useEffect, useMemo, useState } from "react";
import { FALLBACK_PRODUCT_IMAGE, assetUrl, formatPrice, handleImageError } from "../utils.js";
import { calculateOrderSummary, handleWhatsAppOrder } from "../utils/whatsapp.js";

const INITIAL_CUSTOMER = {
  name: "",
  mobile: "",
  address: "",
  instructions: "",
};

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  products = [],
  recentlyAddedId = null,
  count,
  onAddSuggested,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onOrderStarted,
}) {
  const [customer, setCustomer] = useState(INITIAL_CUSTOMER);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const outOfStockIds = useMemo(() => {
    if (!items.length) return [];
    const productMap = new Map(products.map((p) => [p.id, p]));
    return items
      .filter((item) => {
        const live = productMap.get(item.id);
        return live ? !live.inStock : item.inStock === false;
      })
      .map((item) => item.id);
  }, [items, products]);

  const suggestions = useMemo(() => {
    if (!products.length) return [];
    const inCartIds = new Set(items.map((i) => i.id));
    return products
      .filter((p) => p.inStock && !inCartIds.has(p.id))
      .slice(0, 2);
  }, [items, products]);

  const summary = useMemo(() => calculateOrderSummary(items), [items]);

  if (!isOpen) return null;

  const isCheckoutDisabled =
    items.length === 0 || outOfStockIds.length > 0 || isSubmitting;

  const handleFieldChange = (field, value) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) setFormError("");
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (isCheckoutDisabled) return;

    setIsSubmitting(true);
    setFormError("");

    const result = handleWhatsAppOrder({
      items,
      customer,
      outOfStockIds,
    });

    if (!result.ok) {
      setFieldErrors(result.fieldErrors || {});
      setFormError(result.error || "Unable to start WhatsApp order.");
      setIsSubmitting(false);
      return;
    }

    setFieldErrors({});
    if (onOrderStarted) {
      onOrderStarted("WhatsApp order opened in a new tab.");
    }
    setTimeout(() => {
      setIsSubmitting(false);
    }, 600);
  };

  const amountToFreeDelivery = Math.max(
    0,
    summary.freeDeliveryThreshold + 1 - summary.subtotal
  );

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
        aria-label="Shopping cart"
      >
        <div className="drawer-header">
          <div>
            <h2>Your Pantry Cart</h2>
            <p className="drawer-subtitle">
              {count} {count === 1 ? "item" : "items"} selected
            </p>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close shopping cart"
          >
            ×
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <h3>Your cart is empty</h3>
              <p>
                Explore our unpolished millets, wood-pressed oils, and fresh spices to fill your pantry.
              </p>
              <a
                href="#products"
                className="btn-primary"
                onClick={onClose}
              >
                Browse Products
              </a>
            </div>
          ) : (
            <>
              {outOfStockIds.length > 0 && (
                <div className="cart-alert" role="alert">
                  Some items in your cart are currently out of stock. Please remove them to place your order.
                </div>
              )}

              <ul className="cart-list">
                {items.map((item) => {
                  const isOos = outOfStockIds.includes(item.id);
                  const isRecent = recentlyAddedId === item.id;
                  return (
                    <li
                      key={item.id}
                      className={`cart-item ${isOos ? "cart-item-oos" : ""}`}
                    >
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
                          <h3>
                            {item.name}
                            {isRecent && (
                              <span className="cart-recent-tag">Just added</span>
                            )}
                          </h3>
                          <button
                            type="button"
                            className="cart-remove"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            Remove
                          </button>
                        </div>
                        <p className="cart-item-meta">
                          {item.weight ? `${item.weight} · ` : ""}
                          {formatPrice(item.price)} each
                        </p>
                        {isOos && (
                          <p className="cart-item-oos-note">Currently out of stock</p>
                        )}
                        <div className="cart-item-bottom">
                          <div className="qty-selector compact">
                            <button
                              type="button"
                              onClick={() => onDecrement(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              −
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              disabled={isOos}
                              onClick={() => onIncrement(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                          <p className="cart-item-price">
                            {formatPrice(item.price * item.qty)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {suggestions.length > 0 && onAddSuggested && (
                <div className="cart-suggestions">
                  <p className="cart-suggestions-title">Complete Your Pantry</p>
                  <div className="cart-suggestions-list">
                    {suggestions.map((sug) => (
                      <div key={sug.id} className="cart-suggestion-row">
                        <img
                          src={assetUrl(sug.image || FALLBACK_PRODUCT_IMAGE)}
                          alt={sug.name}
                          width="42"
                          height="42"
                          onError={handleImageError}
                        />
                        <div className="cart-suggestion-info">
                          <span>{sug.name}</span>
                          <small>{formatPrice(sug.price)}</small>
                        </div>
                        <button
                          type="button"
                          className="btn-outline cart-suggestion-add"
                          onClick={() => onAddSuggested(sug, 1)}
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <form
                id="whatsapp-checkout-form"
                className="checkout-form"
                onSubmit={handleSubmitOrder}
                noValidate
              >
                <h3 className="checkout-heading">Delivery Details</h3>

                <div className="form-field">
                  <label htmlFor="customer-name">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Kavitha Ramanathan"
                    value={customer.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    required
                  />
                  {fieldErrors.name && (
                    <p className="field-error">{fieldErrors.name}</p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="customer-mobile">
                    Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="customer-mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    value={customer.mobile}
                    onChange={(e) => handleFieldChange("mobile", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.mobile)}
                    required
                  />
                  {fieldErrors.mobile && (
                    <p className="field-error">{fieldErrors.mobile}</p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="customer-address">
                    Delivery Address <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="customer-address"
                    rows="2"
                    autoComplete="street-address"
                    placeholder="House/Flat no., street, area, Coimbatore pincode"
                    value={customer.address}
                    onChange={(e) => handleFieldChange("address", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.address)}
                    required
                  />
                  {fieldErrors.address && (
                    <p className="field-error">{fieldErrors.address}</p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="customer-instructions">
                    Delivery Instructions (optional)
                  </label>
                  <input
                    id="customer-instructions"
                    type="text"
                    placeholder="e.g. Call on arrival, leave at gate"
                    value={customer.instructions}
                    onChange={(e) => handleFieldChange("instructions", e.target.value)}
                  />
                </div>

                {formError && (
                  <p className="form-error-banner" role="alert">
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        <div className="drawer-footer">
          <div className="drawer-summary-list">
            <div className="drawer-summary-row">
              <span>Subtotal ({count} {count === 1 ? "item" : "items"})</span>
              <span>{formatPrice(summary.subtotal)}</span>
            </div>
            <div className="drawer-summary-row">
              <span>Delivery charge</span>
              <span>
                {items.length === 0
                  ? "—"
                  : summary.isFreeDelivery
                    ? "FREE"
                    : summary.deliveryCharge !== null
                      ? formatPrice(summary.deliveryCharge)
                      : "To be confirmed"}
              </span>
            </div>
            <div className="drawer-summary-row total-row">
              <strong>Final Total</strong>
              <strong>
                {items.length === 0
                  ? formatPrice(0)
                  : summary.finalTotal !== null
                    ? formatPrice(summary.finalTotal)
                    : `${formatPrice(summary.subtotal)} + delivery`}
              </strong>
            </div>
          </div>

          <p className="drawer-note">
            {summary.isFreeDelivery
              ? "You qualify for FREE local delivery in Coimbatore!"
              : items.length > 0
                ? `Add ${formatPrice(amountToFreeDelivery)} more for FREE local delivery in Coimbatore.`
                : "Free local delivery in Coimbatore on orders above ₹499."}
          </p>

          <div className="drawer-actions">
            <button
              type="submit"
              form="whatsapp-checkout-form"
              className="btn-primary drawer-checkout"
              disabled={isCheckoutDisabled}
            >
              {isSubmitting ? "Opening WhatsApp…" : "Order via WhatsApp"}
            </button>
            {items.length > 0 && (
              <button
                type="button"
                className="btn-text"
                onClick={onClear}
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
