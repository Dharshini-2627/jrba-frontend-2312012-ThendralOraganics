export default function Toast({ toast, onDismiss, onViewCart }) {
  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <div className="toast-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <p className="toast-message">{toast.message}</p>
      {toast.showCartAction && (
        <button type="button" className="toast-action" onClick={onViewCart}>
          View Cart
        </button>
      )}
      <button
        type="button"
        className="toast-close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
