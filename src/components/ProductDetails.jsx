import { useEffect, useMemo, useState } from "react";
import { FALLBACK_PRODUCT_IMAGE, assetUrl, formatPrice, handleImageError } from "../utils.js";

export default function ProductDetails({
  product,
  allProducts = [],
  onClose,
  onAdd,
  onSelectProduct,
}) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  const relatedProducts = useMemo(() => {
    if (!product || allProducts.length === 0) return [];
    const others = allProducts.filter((p) => p.id !== product.id && p.inStock);
    const sameCat = others.filter((p) => p.category === product.category);
    const diffCat = others.filter((p) => p.category !== product.category);
    return [...sameCat, ...diffCat].slice(0, 3);
  }, [product, allProducts]);

  if (!product) return null;

  const badges = product.badges || ["Organic"];

  const handleAdd = () => {
    if (!product.inStock) return;
    onAdd(product, qty);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          ×
        </button>

        <div className="modal-grid">
          <div className="modal-media">
            <img
              src={assetUrl(product.image || FALLBACK_PRODUCT_IMAGE)}
              alt={`${product.name} (${product.weight})`}
              width="520"
              height="420"
              onError={handleImageError}
            />
          </div>

          <div className="modal-content">
            <div className="modal-badges">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className={`badge ${badge === "Bestseller" ? "badge-bestseller" : "badge-organic"}`}
                >
                  {badge}
                </span>
              ))}
            </div>

            <p className="modal-category">
              {product.category}
              {product.weight ? ` · ${product.weight}` : ""}
            </p>

            <h2 id="modal-product-title">{product.name}</h2>

            <div className="modal-price-row">
              <span className="modal-price">{formatPrice(product.price)}</span>
              <span className={`stock-pill ${product.inStock ? "in-stock" : "out-of-stock"}`}>
                {product.inStock ? "In Stock" : "Currently Out of Stock"}
              </span>
            </div>

            <p className="modal-description">{product.description}</p>

            <div className="freshness-panel">
              <h3>Freshness &amp; Sourcing Details</h3>
              <dl className="freshness-list">
                <div>
                  <dt>Sourced from</dt>
                  <dd>{product.origin || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Ingredients</dt>
                  <dd>{product.ingredients || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Processing</dt>
                  <dd>{product.processingMethod || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Storage</dt>
                  <dd>{product.storage || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Harvest / Batch</dt>
                  <dd>{product.harvestBatch || "Not provided"}</dd>
                </div>
                <div>
                  <dt>Mfg. / Best Before</dt>
                  <dd>
                    {product.mfgDate || product.bestBefore
                      ? `${product.mfgDate || "Not provided"} / ${product.bestBefore || "Not provided"}`
                      : "Not provided"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="modal-purchase">
              <div className="qty-selector" aria-label="Quantity selector">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  disabled={!product.inStock || qty <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.min(20, prev + 1))}
                  disabled={!product.inStock || qty >= 20}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn-primary modal-add-btn"
                disabled={!product.inStock}
                onClick={handleAdd}
              >
                {product.inStock
                  ? `Add to Cart · ${formatPrice(product.price * qty)}`
                  : "Out of Stock"}
              </button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="modal-related">
            <h3>Customers Also Explore</h3>
            <div className="modal-related-grid">
              {relatedProducts.map((rel) => (
                <div key={rel.id} className="related-mini-card">
                  <img
                    src={assetUrl(rel.image || FALLBACK_PRODUCT_IMAGE)}
                    alt={rel.name}
                    width="80"
                    height="64"
                    onError={handleImageError}
                  />
                  <div className="related-mini-info">
                    <button
                      type="button"
                      className="related-mini-title"
                      onClick={() => onSelectProduct && onSelectProduct(rel)}
                    >
                      {rel.name}
                    </button>
                    <span>{formatPrice(rel.price)}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-outline related-mini-add"
                    onClick={() => onAdd(rel, 1)}
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
