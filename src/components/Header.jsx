import { useState } from "react";
import { formatPrice } from "../utils.js";

const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#categories", label: "Categories" },
  { href: "#products", label: "Shop" },
  { href: "#recipes", label: "Recipes" },
  { href: "#story", label: "Our Story" },
  { href: "#contact", label: "Contact" },
];

export default function Header({
  count,
  total,
  wishlistCount = 0,
  onOpenCart,
  onOpenWishlist,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#top" aria-label="Thendral Organics Home">
          <svg
            className="brand-mark"
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="8" fill="#244B36" />
            <path
              d="M23 9C15.5 9 10 13.8 10 21.5c0 .8.1 1.5.2 2.2.7.2 1.5.3 2.3.3 7.5 0 11.5-5 11.5-12.8 0-.8-.3-1.6-1-2.2zm-9.5 11.5c1.8-3.2 4.6-5.6 8-7.2-2.4 2.6-4.7 5.1-8 7.2z"
              fill="#F8F6EF"
            />
          </svg>
          <span className="brand-text">
            Thendral <span>Organics</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="wishlist-trigger"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist, ${wishlistCount} saved ${wishlistCount === 1 ? "item" : "items"}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={wishlistCount > 0 ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="wishlist-badge">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            className="cart-trigger"
            onClick={onOpenCart}
            aria-label={`Open shopping cart, ${count} ${count === 1 ? "item" : "items"}, subtotal ${formatPrice(total)}`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-trigger-label">Cart</span>
            <span className="cart-badge" id="cart-count">
              {count}
            </span>
            <span className="cart-trigger-total" id="cart-total">
              {formatPrice(total)}
            </span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={handleNavClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
