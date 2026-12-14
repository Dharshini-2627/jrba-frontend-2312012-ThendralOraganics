import { CATEGORIES, PRICE_RANGES, SORT_OPTIONS } from "../utils.js";

export default function CategoryFilter({
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  sortBy,
  onSortChange,
  inStockOnly,
  onInStockChange,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <div className="filter-toolbar">
      <div
        id="filter-buttons"
        className="category-chips"
        role="group"
        aria-label="Filter by category"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="chip"
            aria-pressed={category === cat}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="toolbar-controls">
        <label className="stock-toggle">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
          />
          <span>In stock only</span>
        </label>

        <div className="sort-control">
          <label htmlFor="price-select">Price</label>
          <select
            id="price-select"
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value)}
          >
            {PRICE_RANGES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sort-control">
          <label htmlFor="sort-select">Sort by</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn-text"
            onClick={onClearFilters}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
