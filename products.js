/* ============================
   products.js — Task 4
   Product Listing: Filter, Sort
   ============================ */

// ── Product Data ───────────────────────────
const allProducts = [
  // Electronics
  { id: 1,  name: "Wireless Bluetooth Headphones", category: "Electronics", price: 1499, rating: 4.5, reviews: 320, emoji: "🎧", badge: "Best Seller" },
  { id: 2,  name: "Mechanical Keyboard",           category: "Electronics", price: 2999, rating: 4.3, reviews: 215, emoji: "⌨️", badge: "" },
  { id: 3,  name: "USB-C Hub (7-in-1)",            category: "Electronics", price: 899,  rating: 4.1, reviews: 178, emoji: "🔌", badge: "" },
  { id: 4,  name: "Portable Power Bank 20000mAh",  category: "Electronics", price: 1199, rating: 4.6, reviews: 510, emoji: "🔋", badge: "Top Rated" },

  // Clothing
  { id: 5,  name: "Classic White T-Shirt",         category: "Clothing",    price: 349,  rating: 4.0, reviews: 88,  emoji: "👕", badge: "" },
  { id: 6,  name: "Slim Fit Jeans",                category: "Clothing",    price: 799,  rating: 4.2, reviews: 134, emoji: "👖", badge: "" },
  { id: 7,  name: "Running Sneakers",              category: "Clothing",    price: 1599, rating: 4.4, reviews: 267, emoji: "👟", badge: "New" },
  { id: 8,  name: "Formal Blazer",                 category: "Clothing",    price: 2499, rating: 3.9, reviews: 62,  emoji: "🧥", badge: "" },

  // Books
  { id: 9,  name: "JavaScript: The Good Parts",    category: "Books",       price: 399,  rating: 4.8, reviews: 740, emoji: "📘", badge: "Classic" },
  { id: 10, name: "Clean Code by R.C. Martin",     category: "Books",       price: 449,  rating: 4.7, reviews: 890, emoji: "📗", badge: "Must Read" },
  { id: 11, name: "CSS Secrets",                   category: "Books",       price: 349,  rating: 4.5, reviews: 420, emoji: "📙", badge: "" },
  { id: 12, name: "You Don't Know JS",             category: "Books",       price: 299,  rating: 4.6, reviews: 610, emoji: "📕", badge: "Best Seller" },

  // Sports
  { id: 13, name: "Yoga Mat (6mm)",                category: "Sports",      price: 499,  rating: 4.3, reviews: 195, emoji: "🧘", badge: "" },
  { id: 14, name: "Resistance Band Set",           category: "Sports",      price: 299,  rating: 4.1, reviews: 142, emoji: "💪", badge: "" },
  { id: 15, name: "Water Bottle 1L (BPA-Free)",    category: "Sports",      price: 349,  rating: 4.4, reviews: 310, emoji: "🚰", badge: "" },
  { id: 16, name: "Badminton Racket (Set of 2)",   category: "Sports",      price: 699,  rating: 4.0, reviews: 88,  emoji: "🏸", badge: "" },

  // Home
  { id: 17, name: "LED Desk Lamp",                 category: "Home",        price: 799,  rating: 4.3, reviews: 225, emoji: "💡", badge: "" },
  { id: 18, name: "Air Purifier (HEPA)",           category: "Home",        price: 4999, rating: 4.6, reviews: 112, emoji: "🌬️", badge: "Premium" },
  { id: 19, name: "Coffee Mug (Ceramic)",          category: "Home",        price: 199,  rating: 4.2, reviews: 390, emoji: "☕", badge: "" },
  { id: 20, name: "Wall Clock (Wooden)",           category: "Home",        price: 599,  rating: 4.0, reviews: 76,  emoji: "🕐", badge: "" },
];

// ── State ──────────────────────────────────
let activeCategory = "all";

// ── Category Filter ────────────────────────
function setCategory(cat, btn) {
  activeCategory = cat;

  document.querySelectorAll(".filter-tag").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  applyFilters();
}

// ── Stars HTML ─────────────────────────────
function starsHtml(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating))       html += "★";
    else if (i - rating < 1)           html += "☆"; // partial — keep it simple
    else                               html += "☆";
  }
  return html;
}

// ── Render Products ────────────────────────
function renderProducts(list) {
  const grid     = document.getElementById("products-grid");
  const countEl  = document.getElementById("results-count");
  grid.innerHTML = "";

  countEl.textContent = "Showing " + list.length + " of " + allProducts.length + " products";

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="no-products">
        <div class="np-icon">🔍</div>
        <p style="font-size:1rem;font-weight:600;color:#374151;">No products found</p>
        <p style="font-size:.88rem;margin-top:4px;">Try changing your filters or search term.</p>
      </div>`;
    return;
  }

  list.forEach(function (p) {
    const oldPrice = Math.round(p.price * 1.2);
    const badgeHtml = p.badge
      ? `<span class="badge badge-blue" style="margin-bottom:4px;">${p.badge}</span>`
      : "";

    const card = document.createElement("div");
    card.className = "product-card";
    card.id = "product-" + p.id;

    card.innerHTML = `
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        ${badgeHtml}
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span>${starsHtml(p.rating)}</span>
          <span style="color:#0f172a;font-weight:700;">${p.rating}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <div>
          <span class="product-price">₹${p.price.toLocaleString("en-IN")}</span>
          <span class="product-old-price">₹${oldPrice.toLocaleString("en-IN")}</span>
        </div>
        <button class="product-btn" onclick="addToCart('${p.name}', this)">Add to Cart</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ── Apply All Filters + Sort ───────────────
function applyFilters() {
  const searchVal = document.getElementById("search-input").value.trim().toLowerCase();
  const sortVal   = document.getElementById("sort-select").value;
  const priceVal  = document.getElementById("price-select").value;

  let result = allProducts.slice();

  // 1. Category filter
  if (activeCategory !== "all") {
    result = result.filter(p => p.category === activeCategory);
  }

  // 2. Search filter
  if (searchVal) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(searchVal) ||
      p.category.toLowerCase().includes(searchVal)
    );
  }

  // 3. Price filter
  if (priceVal !== "all") {
    const maxPrice = parseInt(priceVal, 10);
    result = result.filter(p => p.price <= maxPrice);
  }

  // 4. Sort
  switch (sortVal) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "name-asc":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break; // keep original order
  }

  renderProducts(result);
}

// ── Add to Cart (simple feedback) ──────────
function addToCart(productName, btn) {
  btn.textContent = "✅ Added!";
  btn.style.background = "#16a34a";
  setTimeout(function () {
    btn.textContent = "Add to Cart";
    btn.style.background = "";
  }, 1500);
}

// ── Init ───────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  renderProducts(allProducts);
});
