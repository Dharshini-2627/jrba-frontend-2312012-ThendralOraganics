import ProductCard from "./ProductCard.jsx";

function ProductSkeleton() {
  return (
    <div className="card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-img" />
      <div className="card-body">
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-line medium" />
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-btn" />
      </div>
    </div>
  );
}

export default function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  onAdd,
  onQuickView,
  onClearFilters,
  wishlistIds = [],
  onToggleWishlist,
  compareIds = [],
  onToggleCompare,
}) {
  if (loading) {
    return (
      <div id="product-grid" className="product-grid" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box state-error" role="alert">
        <h3>Unable to load our pantry</h3>
        <p>{error}</p>
        <button type="button" className="btn-primary" onClick={onRetry}>
          Try Again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="state-box state-empty">
        <h3>No products match your search</h3>
        <p>Try clearing a filter or searching for another millet, oil, or spice.</p>
        <button type="button" className="btn-secondary" onClick={onClearFilters}>
          Clear All Filters
        </button>
      </div>
    );
  }

  return (
    <div id="product-grid" className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
          onQuickView={onQuickView}
          isWishlisted={wishlistIds.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
          isCompared={compareIds.includes(product.id)}
          onToggleCompare={onToggleCompare}
        />
      ))}
    </div>
  );
}
