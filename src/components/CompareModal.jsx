import { useEffect } from "react";
import { FALLBACK_PRODUCT_IMAGE, assetUrl, formatPrice, handleImageError } from "../utils.js";

export default function CompareModal({ products, isOpen, onClose, onAdd, onRemove }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !products || products.length === 0) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog compare-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-modal-title"
      >
        <div className="compare-modal-header">
          <h2 id="compare-modal-title">Compare Products</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close product comparison"
          >
            ×
          </button>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                {products.map((p) => (
                  <th key={p.id} scope="col">
                    <div className="compare-th-card">
                      <img
                        src={assetUrl(p.image || FALLBACK_PRODUCT_IMAGE)}
                        alt={p.name}
                        width="120"
                        height="90"
                        onError={handleImageError}
                      />
                      <span>{p.name}</span>
                      <button
                        type="button"
                        className="btn-text compare-remove-col"
                        onClick={() => onRemove(p.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Price</th>
                {products.map((p) => (
                  <td key={p.id}>
                    <strong>{formatPrice(p.price)}</strong>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Weight / Quantity</th>
                {products.map((p) => (
                  <td key={p.id}>{p.weight || "Not provided"}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Availability</th>
                {products.map((p) => (
                  <td key={p.id}>
                    <span className={`stock-pill ${p.inStock ? "in-stock" : "out-of-stock"}`}>
                      {p.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Ingredients</th>
                {products.map((p) => (
                  <td key={p.id}>{p.ingredients || "Not provided"}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Processing Method</th>
                {products.map((p) => (
                  <td key={p.id}>{p.processingMethod || "Not provided"}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Description</th>
                {products.map((p) => (
                  <td key={p.id}>{p.description || "Not provided"}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Action</th>
                {products.map((p) => (
                  <td key={p.id}>
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={!p.inStock}
                      onClick={() => onAdd(p, 1)}
                    >
                      {p.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
