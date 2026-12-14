export default function CompareBar({
  products,
  onOpenCompare,
  onRemove,
  onClear,
}) {
  if (!products || products.length === 0) return null;

  return (
    <div className="compare-bar" role="region" aria-label="Product comparison tray">
      <div className="container compare-bar-inner">
        <div className="compare-bar-items">
          <span className="compare-bar-label">
            Compare ({products.length}/3):
          </span>
          {products.map((p) => (
            <span key={p.id} className="compare-chip">
              <span>{p.name}</span>
              <button
                type="button"
                onClick={() => onRemove(p.id)}
                aria-label={`Remove ${p.name} from comparison`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="compare-bar-actions">
          <button
            type="button"
            className="btn-primary compare-open-btn"
            disabled={products.length < 2}
            onClick={onOpenCompare}
          >
            {products.length < 2
              ? "Select 1 more"
              : `Compare (${products.length})`}
          </button>
          <button type="button" className="btn-text" onClick={onClear}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
