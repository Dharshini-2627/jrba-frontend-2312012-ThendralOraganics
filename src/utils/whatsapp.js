import { STORE_CONFIG } from "../config/store.js";
import { formatPrice } from "../utils.js";

export function normalizeIndianMobile(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function validateCustomerDetails(customer) {
  const errors = {};
  const name = String(customer.name || "").trim();
  const mobile = normalizeIndianMobile(customer.mobile);
  const address = String(customer.address || "").trim();

  if (name.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!/^[6-9]\d{9}$/.test(mobile)) {
    errors.mobile = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (address.length < 8) {
    errors.address = "Please enter your full delivery address (street, area, pincode).";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalized: {
      name,
      mobile,
      address,
      instructions: String(customer.instructions || "").trim(),
    },
  };
}

export function calculateOrderSummary(items, config = STORE_CONFIG) {
  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const isFreeDelivery = subtotal > config.freeDeliveryThreshold;

  const deliveryCharge = isFreeDelivery
    ? 0
    : typeof config.deliveryChargeBelowThreshold === "number"
      ? config.deliveryChargeBelowThreshold
      : null;

  const finalTotal = deliveryCharge !== null ? subtotal + deliveryCharge : null;

  return {
    totalItems,
    subtotal,
    isFreeDelivery,
    freeDeliveryThreshold: config.freeDeliveryThreshold,
    deliveryCharge,
    finalTotal,
  };
}

export function buildWhatsAppOrderMessage({ items, customer, summary }) {
  const orderLines = items.map((item) => {
    const label = item.weight ? `${item.name} (${item.weight})` : item.name;
    const lineTotal = item.price * item.qty;
    return `- ${label} | Qty: ${item.qty} | Unit: ${formatPrice(item.price)} | Total: ${formatPrice(lineTotal)}`;
  });

  const deliveryText = summary.isFreeDelivery
    ? `FREE (Order above ${formatPrice(summary.freeDeliveryThreshold)})`
    : summary.deliveryCharge !== null
      ? formatPrice(summary.deliveryCharge)
      : `To be confirmed (Order of ${formatPrice(summary.freeDeliveryThreshold)} or below)`;

  const finalTotalText =
    summary.finalTotal !== null
      ? formatPrice(summary.finalTotal)
      : `${formatPrice(summary.subtotal)} + delivery charge (to be confirmed)`;

  const customerLines = [
    `- Name: ${customer.name}`,
    `- Mobile: ${customer.mobile}`,
    `- Delivery Address: ${customer.address}`,
  ];
  if (customer.instructions) {
    customerLines.push(`- Delivery Instructions: ${customer.instructions}`);
  }

  return [
    "🌿 THENDRAL ORGANICS – NEW ORDER",
    "",
    "Hello! I would like to place an order.",
    "",
    "CUSTOMER DETAILS:",
    ...customerLines,
    "",
    "ORDER DETAILS:",
    ...orderLines,
    "",
    "ORDER SUMMARY:",
    `- Total number of items: ${summary.totalItems}`,
    `- Subtotal: ${formatPrice(summary.subtotal)}`,
    `- Delivery charge: ${deliveryText}`,
    `- Final total: ${finalTotalText}`,
    "",
    "Please confirm the availability and delivery details.",
    "",
    "Thank you!",
  ].join("\n");
}

export function buildWhatsAppUrl(message, phoneNumber = STORE_CONFIG.whatsappNumber) {
  const cleanPhone = String(phoneNumber || "").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function handleWhatsAppOrder({ items, customer, outOfStockIds = [] }) {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      ok: false,
      error: "Your cart is empty. Please add items before ordering.",
    };
  }

  if (outOfStockIds.length > 0) {
    return {
      ok: false,
      error: "Please remove out-of-stock items from your cart before ordering.",
    };
  }

  const validation = validateCustomerDetails(customer);
  if (!validation.isValid) {
    return {
      ok: false,
      fieldErrors: validation.errors,
      error: "Please complete your delivery details to place the order.",
    };
  }

  const summary = calculateOrderSummary(items);
  const message = buildWhatsAppOrderMessage({
    items,
    customer: validation.normalized,
    summary,
  });
  const url = buildWhatsAppUrl(message);

  window.open(url, "_blank", "noopener,noreferrer");

  return {
    ok: true,
    url,
    message,
    summary,
  };
}
