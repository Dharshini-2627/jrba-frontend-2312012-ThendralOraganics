import { useEffect } from "react";
import { FALLBACK_PRODUCT_IMAGE, assetUrl, formatPrice, handleImageError } from "../utils.js";

export default function RecipeModal({ recipe, products = [], onClose, onAddMultiple }) {
  useEffect(() => {
    if (!recipe) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const linkedProducts = recipe.requiredProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const inStockLinked = linkedProducts.filter((p) => p.inStock);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog recipe-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close recipe"
        >
          ×
        </button>

        <div className="modal-grid">
          <div className="modal-media">
            <img
              src={assetUrl(recipe.image || FALLBACK_PRODUCT_IMAGE)}
              alt={recipe.title}
              width="520"
              height="400"
              onError={handleImageError}
            />
          </div>

          <div className="modal-content">
            <p className="eyebrow">{recipe.category}</p>
            <h2 id="recipe-modal-title">{recipe.title}</h2>
            <p className="modal-category">
              Prep time: {recipe.prepTime} · {recipe.servings}
            </p>

            <h3 className="recipe-subhead">Ingredients</h3>
            <ul className="recipe-list">
              {recipe.ingredients.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h3 className="recipe-subhead">Preparation</h3>
            <ol className="recipe-list">
              {recipe.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>

            {linkedProducts.length > 0 && (
              <div className="recipe-products-box">
                <h3 className="recipe-subhead">Thendral Organics Pantry Items</h3>
                <div className="recipe-chips">
                  {linkedProducts.map((p) => (
                    <span key={p.id} className="recipe-product-pill">
                      {p.name} ({formatPrice(p.price)})
                    </span>
                  ))}
                </div>
                {inStockLinked.length > 0 && (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      onAddMultiple(inStockLinked);
                      onClose();
                    }}
                  >
                    Add {inStockLinked.length} Pantry {inStockLinked.length === 1 ? "Item" : "Items"} to Cart
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
