import { STORE_CONFIG } from "../config/store.js";

export default function Footer({ onSelectCategory }) {
  const handleCategoryJump = (cat) => {
    if (onSelectCategory) onSelectCategory(cat);
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">{STORE_CONFIG.brandName}</p>
          <p className="footer-tagline">
            Honest, unrefined South Indian pantry staples sourced directly from
            smallholder organic farms around Coimbatore.
          </p>
          <div className="footer-socials" aria-label="Social links">
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              WhatsApp
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Shop</h3>
          <ul>
            <li>
              <a href="#products" onClick={() => handleCategoryJump("Millets")}>
                Heritage Millets
              </a>
            </li>
            <li>
              <a href="#products" onClick={() => handleCategoryJump("Oils")}>
                Wood-Pressed Oils
              </a>
            </li>
            <li>
              <a href="#products" onClick={() => handleCategoryJump("Spices")}>
                Heirloom Spices
              </a>
            </li>
            <li>
              <a href="#products" onClick={() => handleCategoryJump("Snacks")}>
                Healthy Snacks
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><a href="#categories">Featured Categories</a></li>
            <li><a href="#bestsellers">Best Sellers</a></li>
            <li><a href="#story">Our Farm Story</a></li>
            <li><a href="#newsletter">Newsletter</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Visit &amp; Order</h3>
          <address>
            {STORE_CONFIG.addressLines[0]}
            <br />
            {STORE_CONFIG.addressLines[1]}
            <br />
            <br />
            WhatsApp:{" "}
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {STORE_CONFIG.whatsappDisplay}
            </a>
            <br />
            Email:{" "}
            <a href={`mailto:${STORE_CONFIG.email}`}>
              {STORE_CONFIG.email}
            </a>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 {STORE_CONFIG.brandName}. All rights reserved.</p>
          <p>Grown without synthetic pesticides · Packed fresh in Coimbatore</p>
        </div>
      </div>
    </footer>
  );
}
