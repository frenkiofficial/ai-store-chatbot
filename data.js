// Built by @frenkiofficial — https://github.com/frenkiofficial
/* Luna Boutique — sample store data (all fictional, for demo only).
   No real customers, orders, or payments. No API calls. */

var LUNA_STORE = {
  name: "Luna Boutique",
  tagline: "Effortless women's fashion, made for real life.",
  location: "Austin, Texas, USA",
  supportHours: "Monday–Friday, 9:00 AM–5:00 PM CT",
  supportEmail: "hello@lunaboutique.example",
  currency: "$",
  freeShippingOver: 75,
  returnDays: 30
};

/* 12 products. sizes: sizes the style comes in. stock: units left in total. */
var LUNA_PRODUCTS = [
  { id: "LB-101", name: "Solana Summer Dress", price: 68.00, category: "Dresses", color: "Coral", sizes: ["XS", "S", "M", "L", "XL"], stock: 12, grad: ["#f7b267", "#e76f51"], blurb: "Breezy midi dress with a smocked bodice — made for warm days and long evenings.", tags: ["summer", "dress", "midi", "casual", "vacation"] },
  { id: "LB-102", name: "Marina Linen Midi Dress", price: 84.00, category: "Dresses", color: "Sand", sizes: ["XS", "S", "M", "L"], stock: 5, grad: ["#e9d8a6", "#b08968"], blurb: "Breathable European linen with pockets and a tie waist. Dress it up or down.", tags: ["linen", "dress", "midi", "summer", "work"] },
  { id: "LB-103", name: "Cloud Cotton Tee", price: 28.00, category: "Tops", color: "White", sizes: ["XS", "S", "M", "L", "XL"], stock: 24, grad: ["#e0fbfc", "#98c1d9"], blurb: "The soft everyday tee. Pre-shrunk organic cotton, relaxed fit, zero fuss.", tags: ["tee", "tshirt", "top", "cotton", "casual", "basic"] },
  { id: "LB-104", name: "Riviera Wide-Leg Trousers", price: 72.00, category: "Bottoms", color: "Olive", sizes: ["XS", "S", "M", "L", "XL"], stock: 8, grad: ["#a3b18a", "#588157"], blurb: "High-waisted wide-leg trousers that move with you — office to dinner, no change needed.", tags: ["trousers", "pants", "wide-leg", "work", "bottoms"] },
  { id: "LB-105", name: "Petal Knit Cardigan", price: 64.00, category: "Knitwear", color: "Blush", sizes: ["S", "M", "L"], stock: 0, grad: ["#ffcdb2", "#e5989b"], blurb: "Cloud-soft knit cardigan with drop shoulders. Currently sold out — join the waitlist.", tags: ["cardigan", "knit", "knitwear", "sweater", "cozy"] },
  { id: "LB-106", name: "Harbor Denim Jacket", price: 92.00, category: "Outerwear", color: "Light wash", sizes: ["XS", "S", "M", "L", "XL"], stock: 7, grad: ["#a8dadc", "#457b9d"], blurb: "A classic denim jacket, slightly oversized, with brass buttons. Goes with everything.", tags: ["jacket", "denim", "outerwear", "jeans"] },
  { id: "LB-107", name: "Bloom Slip Skirt", price: 54.00, category: "Bottoms", color: "Sage", sizes: ["XS", "S", "M", "L"], stock: 15, grad: ["#b7e4c7", "#74a57f"], blurb: "Fluid midi slip skirt with a bias cut — it catches the light when you walk.", tags: ["skirt", "slip", "midi", "bottoms", "party"] },
  { id: "LB-108", name: "Aurora Silk Blouse", price: 76.00, category: "Tops", color: "Ivory", sizes: ["XS", "S", "M", "L"], stock: 4, grad: ["#fde2e4", "#cdb4db"], blurb: "Mulberry silk blouse with a soft drape. The one piece that makes any outfit look finished.", tags: ["blouse", "silk", "top", "work", "elegant"] },
  { id: "LB-109", name: "Coastline Linen Shorts", price: 42.00, category: "Bottoms", color: "Navy", sizes: ["XS", "S", "M", "L", "XL"], stock: 18, grad: ["#caf0f8", "#0077b6"], blurb: "Easy linen shorts with an elastic waist and deep pockets. Summer's default setting.", tags: ["shorts", "linen", "summer", "bottoms", "casual"] },
  { id: "LB-110", name: "Luna Cashmere Scarf", price: 48.00, category: "Accessories", color: "Camel", sizes: ["One size"], stock: 11, grad: ["#e6ccb2", "#b08968"], blurb: "Feather-light cashmere-blend scarf. Warm without bulk, soft from day one.", tags: ["scarf", "cashmere", "accessory", "accessories", "gift"] },
  { id: "LB-111", name: "Dune Leather Sandals", price: 58.00, category: "Shoes", color: "Tan", sizes: ["6", "7", "8", "9", "10"], stock: 9, grad: ["#f4d35e", "#ee964b"], blurb: "Hand-finished leather sandals with a cushioned footbed. Broken in from the first wear.", tags: ["sandals", "shoes", "leather", "summer", "footwear"] },
  { id: "LB-112", name: "Starlight Evening Dress", price: 128.00, category: "Dresses", color: "Midnight", sizes: ["XS", "S", "M", "L"], stock: 3, grad: ["#3a0ca3", "#4361ee"], blurb: "Floor-length evening dress with a subtle shimmer. For weddings, galas, and big nights.", tags: ["dress", "evening", "formal", "wedding", "party", "gown"] }
];

var LUNA_SHIPPING = [
  { zone: "US Standard", cost: 4.95, eta: "3–5 business days", note: "Free on orders over $75" },
  { zone: "US Express", cost: 12.95, eta: "1–2 business days", note: "Order by 2 PM CT for same-day dispatch" },
  { zone: "US Overnight", cost: 24.95, eta: "Next business day", note: "Order by 12 PM CT" },
  { zone: "International", cost: 19.95, eta: "7–14 business days", note: "Duties are calculated at checkout" }
];

var LUNA_RETURNS = {
  days: 30,
  condition: "Items must be unworn, unwashed, with tags attached.",
  label: "Return shipping is free — we email you a prepaid label.",
  refund: "Refunds go back to your original payment method within 3–5 business days of us receiving the return.",
  exchange: "Exchanges for a different size are free, and we ship the new size before your return arrives.",
  exceptions: "Final-sale items (marked 'Final sale') and earrings cannot be returned for hygiene reasons."
};

var LUNA_PAYMENTS = ["Visa", "Mastercard", "American Express", "PayPal", "Apple Pay", "Google Pay", "Klarna (pay in 4)"];

var LUNA_PROMO = { code: "WELCOME10", discount: "10% off your first order", terms: "One use per customer. Enter the code at checkout." };

/* Sample orders visitors can try in the chat. */
var LUNA_ORDERS = {
  "LB-12345": {
    customer: "Maya R.", total: 68.00, items: ["Solana Summer Dress (M, Coral)"],
    status: "Delivered",
    timeline: [
      { label: "Order placed", date: "Nov 22, 2026", done: true },
      { label: "Shipped from Austin, TX", date: "Nov 23, 2026", done: true },
      { label: "Out for delivery", date: "Nov 26, 2026", done: true },
      { label: "Delivered", date: "Nov 26, 2026", done: true }
    ]
  },
  "LB-12346": {
    customer: "Sofia L.", total: 140.00, items: ["Aurora Silk Blouse (S, Ivory)", "Riviera Wide-Leg Trousers (S, Olive)"],
    status: "Shipped — arriving Dec 2, 2026",
    timeline: [
      { label: "Order placed", date: "Nov 27, 2026", done: true },
      { label: "Shipped from Austin, TX", date: "Nov 28, 2026", done: true },
      { label: "Estimated delivery", date: "Dec 2, 2026", done: false }
    ]
  },
  "LB-12347": {
    customer: "Emma K.", total: 128.00, items: ["Starlight Evening Dress (M, Midnight)"],
    status: "Processing — ships within 1 business day",
    timeline: [
      { label: "Order placed", date: "Nov 28, 2026", done: true },
      { label: "Preparing your order", date: "Nov 28, 2026", done: false },
      { label: "Estimated delivery", date: "Dec 3, 2026", done: false }
    ]
  }
};

/* Clickable example questions shown above the chat input. */
var LUNA_SUGGESTIONS = [
  "Do you have a summer dress in size M?",
  "How much is shipping to the US?",
  "Track my order LB-12345",
  "What is your return policy?"
];
