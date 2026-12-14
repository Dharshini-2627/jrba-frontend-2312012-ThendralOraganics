export const formatPrice = (amount) =>
  Number(amount || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

export const CATEGORIES = ["All", "Millets", "Oils", "Spices", "Snacks"];

export const SORT_OPTIONS = [
  { value: "featured", label: "Popularity / Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
];

export const PRICE_RANGES = [
  { value: "all", label: "All Prices" },
  { value: "under-100", label: "Under ₹100" },
  { value: "100-250", label: "₹100 – ₹250" },
  { value: "above-250", label: "Above ₹250" },
];

export const assetUrl = (relativePath) => {
  const clean = String(relativePath || "").replace(/^\/+/, "");
  const base = (import.meta && import.meta.env && import.meta.env.BASE_URL) || "/";
  return `${base}${clean}`;
};

export const FALLBACK_PRODUCT_IMAGE = "images/fallback-product.svg";

export const handleImageError = (event) => {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === "true") return;
  img.dataset.fallbackApplied = "true";
  img.src = assetUrl(FALLBACK_PRODUCT_IMAGE);
};
