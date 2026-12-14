import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import HeroSection from "./components/hero/HeroSection.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import WishlistDrawer from "./components/WishlistDrawer.jsx";
import CompareBar from "./components/CompareBar.jsx";
import CompareModal from "./components/CompareModal.jsx";
import RecipeModal from "./components/RecipeModal.jsx";
import Toast from "./components/Toast.jsx";
import Footer from "./components/Footer.jsx";
import { useCart } from "./hooks/useCart.js";
import { useWishlist } from "./hooks/useWishlist.js";
import {
  CATEGORY_HIGHLIGHTS,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from "./data/products.js";
import { RECIPES, TRUST_PILLARS } from "./data/recipes.js";
import { FALLBACK_PRODUCT_IMAGE, assetUrl, handleImageError } from "./utils.js";

const RECENT_VIEWED_KEY = "thendral_organics_recent_v1";

function loadRecentViewed() {
  try {
    const raw = window.localStorage.getItem(RECENT_VIEWED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

const WHY_ICONS = {
  direct: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  "cold-pressed": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  "clean-label": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
      <line x1="16" y1="8" x2="2" y2="22" />
      <line x1="17.5" y1="15" x2="9" y2="15" />
    </svg>
  ),
  "fresh-batches": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [recentIds, setRecentIds] = useState(loadRecentViewed);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState({ type: "", text: "" });

  const {
    items,
    addToCart,
    removeFromCart,
    incrementQty,
    decrementQty,
    clearCart,
    count,
    total,
  } = useCart();

  const {
    wishlistIds,
    wishlistCount,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(assetUrl("data/products.json"));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load products:", err);
      setError("Sorry, our products could not be loaded right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_VIEWED_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [recentIds]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, showCartAction = true) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, showCartAction });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const handleAddToCart = useCallback(
    (product, qty = 1) => {
      const added = addToCart(product, qty);
      if (!added) return;
      setRecentlyAddedId(product.id);
      const qtyLabel = qty > 1 ? `${qty} × ` : "";
      showToast(`Added ${qtyLabel}${product.name} to your cart.`);
    },
    [addToCart, showToast]
  );

  const handleAddMultiple = useCallback(
    (productList) => {
      let addedCount = 0;
      productList.forEach((p) => {
        if (addToCart(p, 1)) {
          addedCount += 1;
          setRecentlyAddedId(p.id);
        }
      });
      if (addedCount > 0) {
        showToast(`Added ${addedCount} pantry ${addedCount === 1 ? "item" : "items"} to your cart.`);
      }
    },
    [addToCart, showToast]
  );

  const handleOpenProductDetails = useCallback((product) => {
    setSelectedProduct(product);
    if (product?.id) {
      setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 4));
    }
  }, []);

  const handleToggleCompare = useCallback(
    (id) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 3) {
          showToast("You can compare up to 3 products at a time.", false);
          return prev;
        }
        return [...prev, id];
      });
    },
    [showToast]
  );

  const handleClearFilters = useCallback(() => {
    setCategory("All");
    setPriceRange("all");
    setQuery("");
    setSortBy("featured");
    setInStockOnly(false);
  }, []);

  const handleSelectCategoryAndScroll = useCallback((cat) => {
    setCategory(cat);
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const hasActiveFilters =
    category !== "All" ||
    priceRange !== "all" ||
    query.trim() !== "" ||
    sortBy !== "featured" ||
    inStockOnly;

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = products.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesStock = !inStockOnly || p.inStock;
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under-100" && p.price < 100) ||
        (priceRange === "100-250" && p.price >= 100 && p.price <= 250) ||
        (priceRange === "above-250" && p.price > 250);
      const matchesQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.weight && p.weight.toLowerCase().includes(q)) ||
        (p.ingredients && p.ingredients.toLowerCase().includes(q));
      return matchesCat && matchesStock && matchesPrice && matchesQuery;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "featured":
      default:
        sorted.sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)));
        break;
    }
    return sorted;
  }, [products, category, priceRange, query, inStockOnly, sortBy]);

  const bestsellers = useMemo(
    () => products.filter((p) => p.isBestseller && p.inStock).slice(0, 4),
    [products]
  );

  const wishlistProducts = useMemo(
    () => wishlistIds.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [wishlistIds, products]
  );

  const compareProducts = useMemo(
    () => compareIds.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [compareIds, products]
  );

  const recentlyViewedProducts = useMemo(
    () => recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [recentIds, products]
  );

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (newsletterLoading) return;

    const trimmed = newsletterEmail.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterMsg({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    const apiBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
    if (import.meta.env.PROD && !apiBase) {
      setNewsletterMsg({
        type: "info",
        text: "Newsletter service requires a separately hosted backend (VITE_API_BASE_URL).",
      });
      return;
    }

    setNewsletterLoading(true);
    setNewsletterMsg({ type: "", text: "" });

    try {
      const res = await fetch(`${apiBase}/api/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setNewsletterMsg({
          type: res.status === 409 ? "info" : "error",
          text:
            data.error ||
            "Could not complete your subscription. Please try again.",
        });
        return;
      }

      setNewsletterMsg({
        type: "success",
        text:
          data.message ||
          "Thank you for subscribing! Please check your inbox for our welcome note.",
      });
      setNewsletterEmail("");
    } catch (err) {
      console.error("Newsletter request failed:", err);
      setNewsletterMsg({
        type: "error",
        text: "Unable to connect to the subscription service. Please try again later.",
      });
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <>
      <a className="skip-link" href="#products">
        Skip to products
      </a>

      <Header
        count={count}
        total={total}
        wishlistCount={wishlistCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <main>
        <HeroSection />

        {/* Featured Categories */}
        <section id="categories" className="section categories-section" aria-labelledby="categories-title">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">Curated Pantry</p>
              <h2 id="categories-title">Shop by Category</h2>
              <p className="section-lead">
                Every staple is minimally processed to retain its natural fiber, aroma, and nourishment.
              </p>
            </div>

            <div className="category-grid">
              {CATEGORY_HIGHLIGHTS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="category-card"
                  onClick={() => handleSelectCategoryAndScroll(cat.id)}
                >
                  <div className="category-card-img">
                    <img
                      src={assetUrl(cat.image)}
                      alt={cat.title}
                      width="360"
                      height="240"
                      loading="lazy"
                    />
                  </div>
                  <div className="category-card-body">
                    <span className="category-card-sub">{cat.subtitle}</span>
                    <h3>{cat.title}</h3>
                    <p>{cat.description}</p>
                    <span className="category-card-link">Explore {cat.id} →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Best-Selling Products */}
        {bestsellers.length > 0 && (
          <section id="bestsellers" className="section bestsellers-section" aria-labelledby="bestsellers-title">
            <div className="container">
              <div className="section-header row-between">
                <div>
                  <p className="eyebrow">Customer Favorites</p>
                  <h2 id="bestsellers-title">Best-Selling Staples</h2>
                </div>
                <a className="btn-text" href="#products">
                  View all products →
                </a>
              </div>

              <div className="product-grid">
                {bestsellers.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAdd={handleAddToCart}
                    onQuickView={handleOpenProductDetails}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={toggleWishlist}
                    isCompared={compareIds.includes(product.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Full Product Catalogue */}
        <section id="products" className="section products-section" aria-labelledby="products-title">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">Organic Storefront</p>
              <h2 id="products-title">Our Complete Pantry</h2>
              <p className="section-lead">
                Browse by category, price range, or availability, and compare up to three products side by side.
              </p>
            </div>

            <div id="catalogue-controls" className="catalogue-controls">
              <SearchBar query={query} onChange={setQuery} />
              <CategoryFilter
                category={category}
                onCategoryChange={setCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                sortBy={sortBy}
                onSortChange={setSortBy}
                inStockOnly={inStockOnly}
                onInStockChange={setInStockOnly}
                hasActiveFilters={hasActiveFilters}
                onClearFilters={handleClearFilters}
              />
            </div>

            <p id="result-count" className="result-count" aria-live="polite">
              {loading
                ? "Loading fresh harvest catalogue…"
                : `Showing ${visibleProducts.length} of ${products.length} products`}
            </p>

            <ProductGrid
              products={visibleProducts}
              loading={loading}
              error={error}
              onRetry={loadProducts}
              onAdd={handleAddToCart}
              onQuickView={handleOpenProductDetails}
              onClearFilters={handleClearFilters}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
            />

            {recentlyViewedProducts.length > 0 && (
              <div className="recent-viewed-block">
                <div className="recent-viewed-head">
                  <h3>Recently Viewed</h3>
                  <button
                    type="button"
                    className="btn-text"
                    onClick={() => setRecentIds([])}
                  >
                    Clear history
                  </button>
                </div>
                <div className="recent-viewed-grid">
                  {recentlyViewedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="recent-pill-card"
                      onClick={() => handleOpenProductDetails(p)}
                    >
                      <img
                        src={assetUrl(p.image || FALLBACK_PRODUCT_IMAGE)}
                        alt={p.name}
                        width="48"
                        height="48"
                        onError={handleImageError}
                      />
                      <div>
                        <strong>{p.name}</strong>
                        <span>{p.weight}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Recipe & Food Inspiration */}
        <section id="recipes" className="section recipes-section" aria-labelledby="recipes-title">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">Kitchen Inspiration</p>
              <h2 id="recipes-title">Traditional South Indian Recipes</h2>
              <p className="section-lead">
                Simple, everyday ways to cook with unpolished millets, wood-pressed oils, and freshly ground spices.
              </p>
            </div>

            <div className="recipe-grid">
              {RECIPES.map((recipe) => (
                <article key={recipe.id} className="recipe-card">
                  <div className="recipe-card-img">
                    <img
                      src={assetUrl(recipe.image || FALLBACK_PRODUCT_IMAGE)}
                      alt={recipe.title}
                      width="360"
                      height="240"
                      loading="lazy"
                      onError={handleImageError}
                    />
                    <span className="recipe-time-badge">{recipe.prepTime}</span>
                  </div>
                  <div className="recipe-card-body">
                    <p className="category-card-sub">{recipe.category}</p>
                    <h3>{recipe.title}</h3>
                    <p className="recipe-meta-text">
                      {recipe.ingredients.length} ingredients · {recipe.servings}
                    </p>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setSelectedRecipe(recipe)}
                    >
                      View Recipe
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Thendral Organics */}
        <section id="why-us" className="section why-section" aria-labelledby="why-title">
          <div className="container">
            <div className="section-header center">
              <p className="eyebrow">Our Promise</p>
              <h2 id="why-title">Why Choose Thendral Organics</h2>
            </div>

            <div className="why-grid">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <article key={item.id} className="why-card">
                  <div className="why-icon">{WHY_ICONS[item.id]}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trust & Transparency */}
        <section id="transparency" className="section trust-section" aria-labelledby="trust-title">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">Open Pantry Standards</p>
              <h2 id="trust-title">Sourcing &amp; Processing Transparency</h2>
              <p className="section-lead">
                Clear origin, processing, packaging, and storage details for every staple we pack in Coimbatore.
              </p>
            </div>

            <div className="trust-grid">
              {TRUST_PILLARS.map((pillar) => (
                <article key={pillar.id} className="trust-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Organic Farming & Sourcing Story */}
        <section id="story" className="section story-section" aria-labelledby="story-title">
          <div className="container story-grid">
            <div className="story-media">
              <img
                src={assetUrl("images/story-farm.jpg")}
                alt="Organic millet fields and traditional wood-press oil mill in Coimbatore countryside at golden hour"
                width="600"
                height="480"
                loading="lazy"
              />
            </div>

            <div className="story-content">
              <p className="eyebrow">Rooted in Coimbatore</p>
              <h2 id="story-title">From Soil to Table, Without Shortcuts</h2>
              <p>
                Thendral Organics began in Gandhipuram with a simple conviction: everyday
                South Indian staples should taste the way they did before industrial
                refining. We work alongside smallholder farmers in Pollachi, Erode, and
                Kangeyam who cultivate rain-fed millets and turmeric without synthetic
                pesticides.
              </p>
              <p>
                Our groundnut, sesame, and coconut oils are pressed in traditional vaagai
                wood chekkus in small weekly batches, bottled unbleached, and delivered
                fresh to your kitchen.
              </p>
              <div className="story-stats">
                <div>
                  <strong>2019</strong>
                  <span>Founded in Coimbatore</span>
                </div>
                <div>
                  <strong>&lt; 40°C</strong>
                  <span>Wood-press extraction</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Traceable harvest origin</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Testimonials */}
        <section id="testimonials" className="section testimonials-section" aria-labelledby="testimonials-title">
          <div className="container">
            <div className="section-header center">
              <p className="eyebrow">Community Voices</p>
              <h2 id="testimonials-title">Trusted by Home Kitchens</h2>
            </div>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.id} className="testimonial-card">
                  <p className="testimonial-quote">“{t.quote}”</p>
                  <footer className="testimonial-author">
                    <strong>{t.name}</strong>
                    <span>{t.location}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section id="newsletter" className="section newsletter-section" aria-labelledby="newsletter-title">
          <div className="container">
            <div className="newsletter-box">
              <div className="newsletter-copy">
                <p className="eyebrow">Harvest Notes</p>
                <h2 id="newsletter-title">Get Seasonal Harvest Updates</h2>
                <p>
                  Receive monthly notes on fresh millet harvests, wood-pressed oil batches,
                  and traditional South Indian recipes.
                </p>
              </div>

              <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
                <label htmlFor="newsletter-email" className="visually-hidden">
                  Email address
                </label>
                <div className="newsletter-input-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    disabled={newsletterLoading}
                    required
                  />
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={newsletterLoading}
                  >
                    {newsletterLoading ? "Subscribing…" : "Subscribe"}
                  </button>
                </div>
                {newsletterMsg.text && (
                  <p
                    className={`newsletter-feedback ${newsletterMsg.type}`}
                    role="status"
                  >
                    {newsletterMsg.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer onSelectCategory={handleSelectCategoryAndScroll} />

      <CompareBar
        products={compareProducts}
        onOpenCompare={() => setIsCompareOpen(true)}
        onRemove={handleToggleCompare}
        onClear={() => setCompareIds([])}
      />

      <CompareModal
        products={compareProducts}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onAdd={handleAddToCart}
        onRemove={handleToggleCompare}
      />

      <RecipeModal
        recipe={selectedRecipe}
        products={products}
        onClose={() => setSelectedRecipe(null)}
        onAddMultiple={handleAddMultiple}
      />

      <ProductDetails
        product={selectedProduct}
        allProducts={products}
        onClose={() => setSelectedProduct(null)}
        onAdd={handleAddToCart}
        onSelectProduct={handleOpenProductDetails}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        products={products}
        recentlyAddedId={recentlyAddedId}
        count={count}
        onAddSuggested={handleAddToCart}
        onIncrement={incrementQty}
        onDecrement={decrementQty}
        onRemove={removeFromCart}
        onClear={clearCart}
        onOrderStarted={(msg) => showToast(msg, false)}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistProducts}
        onRemove={removeFromWishlist}
        onAddToCart={handleAddToCart}
        onClear={clearWishlist}
      />

      <Toast
        toast={toast}
        onDismiss={() => setToast(null)}
        onViewCart={() => {
          setToast(null);
          setIsCartOpen(true);
        }}
      />
    </>
  );
}
