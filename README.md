# Thendral Organics — Organic Grocery E-Commerce Storefront

A modern, responsive React + Vite e-commerce storefront and Node.js/Express newsletter backend for **Thendral Organics** (Coimbatore), featuring unpolished heritage millets, wood-pressed oils, heirloom spices, wholesome snacks, WhatsApp ordering, and newsletter email notifications.

## Project Structure

```text
thendral-organics/
├── public/
│   ├── data/
│   │   └── products.json           # Product catalogue data
│   └── images/                     # Product & editorial photography
├── server/
│   ├── models/
│   │   └── Subscriber.js           # MongoDB Mongoose subscriber schema
│   ├── routes/
│   │   └── newsletter.js           # POST /api/newsletter/subscribe with rate limiting
│   ├── services/
│   │   └── emailService.js         # Resend admin notification & customer welcome emails
│   ├── tests/
│   │   └── newsletter.test.js      # Automated API & template tests
│   ├── .env.example                # Backend environment variable template
│   ├── app.js                      # Express app factory (CORS, JSON, routes)
│   ├── index.js                    # MongoDB connection & server entrypoint
│   └── package.json
├── src/
│   ├── components/                 # Header, Hero, ProductCard, ProductDetails, CartDrawer, etc.
│   ├── config/
│   │   └── store.js                # WhatsApp business number & delivery charge config
│   ├── data/
│   │   └── products.js             # Category highlights, brand pillars & testimonials
│   ├── hooks/
│   │   └── useCart.js              # Immutable cart state with localStorage persistence
│   ├── utils/
│   │   └── whatsapp.js             # WhatsApp order validation, totals & URL builder
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── utils.js
├── .env.example                    # Frontend API URL template (optional in dev)
├── index.html
├── package.json
└── vite.config.js                  # Configured with base: "./" and /api proxy
```

## Installation & Execution

### 1. Frontend Setup
```bash
npm install
npm run dev      # http://localhost:5173 (proxies /api -> http://localhost:5000)
npm run build    # production build in dist/
```

### 2. Backend & Newsletter Setup
```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` with your credentials:
```env# THENDRAL ORGANICS – COMPLETE WEBSITE UI/UX REFINEMENT AND FEATURE UPGRADE

Act as a Senior Frontend Engineer, UI/UX Designer and E-commerce Product Architect.

I have an existing React + Vite e-commerce website called Thendral Organics.

I am facing a layout problem: some sections have excessive vertical gaps, inconsistent horizontal alignment, inconsistent container widths and uneven spacing.

I want you to inspect and improve the ENTIRE website, not just the section shown in my screenshot.

IMPORTANT: Preserve the existing project, product data, functionality, branding and working components. Do not rebuild the website from scratch.

# PART 1 – FIX GLOBAL ALIGNMENT

Inspect all existing pages and sections.

Identify and fix:
- Excessive vertical gaps between sections.
- Unnecessary margin and padding.
- Inconsistent left and right alignment.
- Different container widths.
- Uneven section spacing.
- Inconsistent card dimensions.
- Misaligned headings and descriptions.
- Inconsistent grid gaps.
- Horizontal overflow.
- Unwanted empty spaces.

Create a consistent global layout system.

Use a reusable container class:

.container {
  width: min(100% - 48px, 1320px);
  margin-inline: auto;
}

Adapt the values based on the existing design and screen size.

Every major section must share the same horizontal alignment.

# PART 2 – FIX THE SECTION SPACING

Review these sections individually:

1. Navigation bar.
2. Hero section.
3. Shop by Category.
4. Customer Favorites.
5. Product Catalogue.
6. Why Choose Us.
7. Our Sourcing Story.
8. Customer Testimonials.
9. Harvest Notes Newsletter.
10. Footer.

Requirements:
- Use consistent section padding.
- Avoid excessive blank space.
- Align all section headings with the same container.
- Ensure section backgrounds transition smoothly.
- Keep a balanced visual hierarchy.
- Avoid arbitrary fixed heights.
- Ensure the page flows naturally when scrolling.

Do not simply reduce every margin. Identify the actual CSS cause of each gap before fixing it.

Check for:
- margin collapse.
- min-height and height values.
- grid and flex alignment.
- default browser margins.
- absolute positioning.
- empty elements.
- unnecessary padding.
- duplicate spacing rules.

# PART 3 – PREMIUM DESIGN SYSTEM

Maintain the existing brand identity.

Colors:
- Forest Green: #244B36
- Sage Green: #9BAE8A
- Cream: #F8F6EF
- Warm White: #FFFDF8
- Terracotta: #C47A55
- Dark Text: #26352B

Typography:
- Elegant serif headings.
- Clean sans-serif body text.
- Consistent font sizes.
- Clear heading hierarchy.

Use:
- Premium product cards.
- Subtle shadows.
- Smooth transitions.
- Consistent border radius.
- Beautiful product imagery.
- Restrained hover effects.

Avoid unnecessary decorations and oversized empty sections.

# PART 4 – ADD UNIQUE AND USEFUL FEATURES

Add the following features while preserving existing functionality.

## 1. Smart Product Discovery

- Search products by name and category.
- Filter by price range.
- Filter by availability.
- Sort by price and popularity.
- Recently viewed products.
- Clear all filters.
- Helpful empty search results.

## 2. Product Comparison

Allow customers to compare up to three products.

Show:
- Product name.
- Price.
- Weight.
- Ingredients.
- Processing method.
- Availability.
- Product description.

## 3. Product Freshness Information

Add a product information section displaying verified information where available:
- Harvest or production batch.
- Manufacturing date.
- Best-before date.
- Storage instructions.
- Ingredient details.
- Sourcing information.

Do not invent dates, certifications or claims. Show unavailable fields as not provided.

## 4. Smart Cart

- Persistent shopping cart.
- Quantity management.
- Free-delivery progress indicator.
- Related product suggestions.
- Recently added items.
- WhatsApp ordering.
- Clear cart functionality.

## 5. Recipe and Food Inspiration

Create a recipe discovery section.

Examples:
- Millet breakfast recipes.
- Traditional South Indian snacks.
- Healthy millet meals.
- Traditional cooking with wood-pressed oils.

Each recipe should show:
- Recipe image.
- Ingredients.
- Preparation time.
- Required Thendral Organics products.
- View Recipe button.

Use authentic content and do not invent health benefits.

## 6. Product Recommendation System

Create a simple recommendation feature.

Examples:
- Frequently bought together.
- Similar products.
- Complete your pantry.
- Customers also explore.

Use actual product categories and available product data.

## 7. Wishlist

- Add products to wishlist.
- Remove products.
- Persist wishlist using localStorage.
- Display wishlist count.
- Add wishlist products to cart.

## 8. Trust and Transparency Section

Create a section showing:
- Product sourcing details.
- Processing methods.
- Ingredient transparency.
- Packaging information.
- Storage guidance.

Only display business claims that are verified.

## 9. Newsletter Improvements

Keep the Harvest Notes section.

Include:
- Email validation.
- Real subscription API integration.
- Admin email notification.
- Customer welcome email.
- Duplicate subscription handling.
- Loading and error states.

## 10. Customer Experience

Add:
- Toast notifications.
- Loading skeletons.
- Recently viewed products.
- Back-to-top button.
- Accessible navigation.
- Mobile menu.
- Helpful empty states.
- Smooth scrolling.

# PART 5 – PRODUCT IMAGE IMPROVEMENT

This is very important.

Every product must display its own relevant photograph.

Examples:
- Foxtail millet → Foxtail millet grains.
- Little millet → Little millet grains.
- Groundnut oil → Groundnut oil bottle.
- Sesame oil → Sesame oil bottle.
- Turmeric powder → Turmeric powder.
- Millet laddus → Millet laddus.

Never use the same generic image for unrelated products.

Maintain consistent image aspect ratios and professional image cropping.

Provide meaningful alt text and image fallbacks.

# PART 6 – RESPONSIVE DESIGN

Test the entire website at:

- 360px mobile.
- 390px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

Make sure:
- All sections align correctly.
- No horizontal scrolling occurs.
- Cards fit the available width.
- Text does not overflow.
- Navigation works.
- Images retain appropriate proportions.
- Cart and forms work on mobile.

# PART 7 – CODE QUALITY

- Inspect the existing source before editing.
- Reuse existing React components.
- Create reusable layout components.
- Use consistent CSS variables.
- Remove duplicate CSS.
- Avoid unnecessary dependencies.
- Preserve existing cart logic.
- Preserve WhatsApp ordering.
- Preserve newsletter integration.
- Do not break the 3D hero implementation.
- Avoid hardcoded fake functionality.
- Fix all console errors and warnings.

# PART 8 – FINAL QUALITY ASSURANCE

Before finishing:

1. Review the entire homepage.
2. Fix every inconsistent section gap.
3. Verify common horizontal alignment.
4. Check all product cards.
5. Test all interactive features.
6. Test the cart.
7. Test WhatsApp ordering.
8. Test newsletter subscription.
9. Test the 3D hero.
10. Test all responsive layouts.
11. Run npm run build.
12. Fix all build errors.

# FINAL EXPECTATION

I want Thendral Organics to look like a professionally designed premium organic e-commerce brand.

Every section should be aligned, visually connected, properly spaced and responsive.

The entire website must feel like one consistent design system rather than separate sections designed independently.

Do not only give me recommendations. Inspect, implement, test and provide the complete updated source code.

At the end, list:
- Root causes of the spacing problem.
- Files modified.
- Features added.
- Testing completed.
- Any remaining configuration required.
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/thendral-organics

ADMIN_EMAIL=your-business-email@example.com
EMAIL_FROM=Thendral Organics <onboarding@resend.dev>
RESEND_API_KEY=re_your_resend_api_key_here
```

- Set `ADMIN_EMAIL` to your Thendral Organics business email address where you want to receive new subscriber alerts.
- Set `RESEND_API_KEY` from your [Resend](https://resend.com) dashboard, and `EMAIL_FROM` to a verified sender domain (or Resend's `onboarding@resend.dev` for testing).
- Start the backend server:
```bash
npm run dev      # starts API on http://localhost:5000
npm test         # runs newsletter API unit & integration tests
```

## Testing Checklist

- **Product Catalogue & Cart**: Search, category filters, sorting, `In stock only` toggle, Quick View modal, cart persistence, and WhatsApp checkout validation.
- **Newsletter Backend (`cd server && npm test`)**:
  - New email subscription (`201 Created`) + MongoDB persistence + admin & welcome email dispatch
  - Invalid email rejection (`400 Bad Request`)
  - Duplicate email prevention (`409 Conflict`)
  - Rollback on email delivery failure (`502 Bad Gateway`)
  - Rate limiting (`429 Too Many Requests`)
- **End-to-End Newsletter Test**:
  1. Start MongoDB, run `npm run dev` inside `server/`, and run `npm run dev` in the root folder.
  2. Scroll to **Get Seasonal Harvest Updates**, submit a real email address, and verify:
     - The button disables and shows `Subscribing…` during submission.
     - Success message appears only after the backend responds with `201`.
     - Submitting the same email again shows the duplicate-subscription notice.
     - Your `ADMIN_EMAIL` receives **New Newsletter Subscriber – Thendral Organics**.
     - The subscriber receives **Welcome to Thendral Organics – Harvest Notes!**.

## GitHub Pages Deployment

`base: "./"` is configured in `vite.config.js` for the static frontend. For production newsletter subscriptions on a static host, deploy `server/` to a Node host (Render, Railway, Fly.io, etc.), set `CLIENT_ORIGIN` to your GitHub Pages URL, and set `VITE_API_BASE_URL` in your frontend build environment to your deployed backend URL.
