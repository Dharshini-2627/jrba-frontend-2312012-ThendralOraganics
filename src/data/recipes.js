export const RECIPES = [
  {
    id: "R01",
    title: "Thinai Ven Pongal (Foxtail Millet)",
    category: "Millet Breakfast",
    prepTime: "25 mins",
    servings: "3–4 servings",
    image: "images/cat-millets.jpg",
    requiredProductIds: ["P01", "P04"],
    ingredients: [
      "1 cup Foxtail Millet (rinsed & soaked 15 mins)",
      "1/3 cup yellow moong dal (dry roasted)",
      "2 tbsp Cold-Pressed Groundnut Oil or ghee",
      "1 tsp whole black pepper, 1 tsp cumin seeds",
      "Fresh curry leaves, grated ginger & salt to taste",
    ],
    steps: [
      "Dry roast moong dal until fragrant, then combine with soaked Foxtail Millet and 3.5 cups water.",
      "Pressure cook for 3 whistles until soft and mashable.",
      "Warm Cold-Pressed Groundnut Oil in a small pan, crackle cumin, crushed pepper, ginger, and curry leaves.",
      "Fold the tempering into the warm millet pongal and serve hot with coconut chutney.",
    ],
  },
  {
    id: "R02",
    title: "Coimbatore Drumstick & Shallot Sambar",
    category: "Traditional Meal",
    prepTime: "35 mins",
    servings: "4 servings",
    image: "images/cat-spices.jpg",
    requiredProductIds: ["P07", "P08", "P05"],
    ingredients: [
      "1/2 cup toor dal cooked with 1/4 tsp Heirloom Turmeric Powder",
      "2 tbsp Traditional Sambar Powder",
      "1.5 tbsp Cold-Pressed Sesame Oil",
      "10 shallots, 1 drumstick, 1 tomato, tamarind extract",
      "Mustard seeds, fenugreek & fresh curry leaves",
    ],
    steps: [
      "Simmer shallots and drumstick in tamarind water with salt and Heirloom Turmeric Powder until tender.",
      "Stir in Traditional Sambar Powder and let the raw aroma cook off for 4 minutes.",
      "Add mashed cooked dal and adjust consistency with warm water.",
      "Temper mustard seeds, fenugreek, and curry leaves in Cold-Pressed Sesame Oil and pour over the sambar.",
    ],
  },
  {
    id: "R03",
    title: "Samai Vegetable Pulao (Little Millet)",
    category: "Healthy Millet Meal",
    prepTime: "30 mins",
    servings: "3 servings",
    image: "images/cat-oils.jpg",
    requiredProductIds: ["P02", "P04", "P07"],
    ingredients: [
      "1 cup Little Millet (Samai)",
      "2 tbsp Cold-Pressed Groundnut Oil",
      "1/4 tsp Heirloom Turmeric Powder",
      "1 cup mixed carrots, beans & green peas",
      "Whole bay leaf, cinnamon, clove & sliced onion",
    ],
    steps: [
      "Rinse Little Millet and soak for 15 minutes, then drain completely.",
      "Heat Cold-Pressed Groundnut Oil in a heavy pan, sauté whole spices, onions, and mixed vegetables.",
      "Add Heirloom Turmeric Powder, salt, and 2 cups water; bring to a gentle boil.",
      "Stir in Little Millet, cover, and cook on low heat for 10–12 minutes until fluffy.",
    ],
  },
  {
    id: "R04",
    title: "Evening Millet & Spice Tea-Time Platter",
    category: "South Indian Snacks",
    prepTime: "5 mins",
    servings: "4 servings",
    image: "images/cat-snacks.jpg",
    requiredProductIds: ["P09", "P10"],
    ingredients: [
      "100 g Crispy Ragi Murukku",
      "4 Millet Jaggery Laddus",
      "Freshly brewed sukku malli coffee or filter kaapi",
    ],
    steps: [
      "Arrange Crispy Ragi Murukku and Millet Jaggery Laddus on a serving plate.",
      "Pair with warm sukku malli coffee or spiced herbal tea for a balanced sweet-and-savory evening snack.",
    ],
  },
];

export const TRUST_PILLARS = [
  {
    id: "sourcing",
    title: "Verified Kongu Region Sourcing",
    detail:
      "Every product lists its harvest origin across Coimbatore, Pollachi, Erode, Kangeyam, and Dharmapuri smallholder farms.",
  },
  {
    id: "processing",
    title: "Traditional Minimal Processing",
    detail:
      "Oils are pressed in vaagai wood chekkus below 40°C; millets remain unpolished; spices are sun-cured and stone-ground.",
  },
  {
    id: "ingredients",
    title: "Full Ingredient Transparency",
    detail:
      "Single-origin grains, spices, and oils with zero artificial colors, bleaching agents, palm oil, or refined sugar.",
  },
  {
    id: "packaging",
    title: "Freshness Packaging & Storage",
    detail:
      "Packed in small weekly batches with clear storage guidance on every product detail card.",
  },
];
