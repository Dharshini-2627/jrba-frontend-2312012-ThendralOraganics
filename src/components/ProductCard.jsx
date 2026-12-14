import { FALLBACK_PRODUCT_IMAGE, assetUrl, formatPrice, handleImageError } from "../utils.js";

export default function ProductCard({
  product,
  onAdd,
  onQuickView,
  isWishlisted = false,
  onToggleWishlist,
  isCompared = false,
  onToggleCompare,
}) {
  const badges = product.badges || (product.isBestseller ? ["Bestseller", "Organic"] : ["Organic"]);

  return (
    <article className={`card ${!product.inStock ? "card-oos" : ""}`}>
      <div className="card-media">
        <img
          src={assetUrl(product.image || FALLBACK_PRODUCT_IMAGE)}
          alt={`${product.name} (${product.weight})`}
          width="400"
          height="300"
          loading="lazy"
          onError={handleImageError}
        />
        <div className="card-badges">
          {badges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className={`badge ${badge === "Bestseller" ? "badge-bestseller" : "badge-organic"}`}
            >
              {badge}
            </span>
          ))}
        </div>

        {onToggleWishlist && (
          <button
            type="button"
            className={`card-wishlist-btn ${isWishlisted ? "active" : ""}`}
            aria-pressed={isWishlisted}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            onClick={() => onToggleWishlist(product.id)}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill={isWishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        )}

        {!product.inStock && (
          <span className="badge badge-oos">Out of Stock</span>
        )}
      </div>

      <div className="card-body">
        <div className="card-meta-row">
          <p className="card-meta">
            <span>{product.category}</span>
            {product.weight && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.weight}</span>
              </>
            )}
          </p>
          {onToggleCompare && (
            <button
              type="button"
              className={`compare-toggle-btn ${isCompared ? "active" : ""}`}
              aria-pressed={isCompared}
              onClick={() => onToggleCompare(product.id)}
            >
              {isCompared ? "✓ Comparing" : "+ Compare"}
            </button>
          )}
        </div>

        <h3 className="card-title">{product.name}</h3>

        <div className="card-price-row">
          <p className="price">{formatPrice(product.price)}</p>
          <p className={`stock-label ${product.inStock ? "in-stock" : "out-of-stock"}`}>
            {product.inStock ? "In stock" : "Out of stock"}
          </p>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-primary card-add-btn"
            disabled={!product.inStock}
            onClick={() => onAdd(product, 1)}
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>
          <button
            type="button"
            className="btn-outline card-quick-btn"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
          >
            Quick View
          </button>
        </div>
      </div>
    </article>
  );
}
