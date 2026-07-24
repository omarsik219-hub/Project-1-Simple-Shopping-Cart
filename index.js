const addToCart = require("./modules/addToCart");
const removeFromCart = require("./modules/removeFromCart");
const listCart = require("./modules/listCart");
const calculateTotal = require("./modules/calculateTotal");
const products = require("./data/products");
const cart = require("./data/cart");

// ─────────────────────────────────────────────
// Helper function to display available products
// ─────────────────────────────────────────────
function displayProducts() {
  console.log("\n📦 Available Products:");
  console.log("─".repeat(50));
  console.log(`  ${"ID".padEnd(6)} ${"Name".padEnd(20)} ${"Price".padEnd(10)}`);
  console.log("─".repeat(50));
  products.forEach((p) => {
    console.log(`  ${String(p.id).padEnd(6)} ${p.name.padEnd(20)} $${p.price.toFixed(2).padEnd(10)}`);
  });
  console.log("─".repeat(50));
}

// ─────────────────────────────────────────────
// Main program flow
// ─────────────────────────────────────────────
function main() {
  console.log("\n" + "=".repeat(60));
  console.log("🛍️  WELCOME TO THE SHOPPING CART SYSTEM");
  console.log("=".repeat(60));

  // Show available products
  displayProducts();

  // ── Add some products to the cart ──
  console.log("\n🔄 Adding products to cart...\n");

  console.log(addToCart(1).message); // Laptop
  console.log(addToCart(2).message); // Mouse
  console.log(addToCart(3).message); // Keyboard
  console.log(addToCart(1).message); // Another Laptop
  console.log(addToCart(5).message); // Headphones

  // ── List the cart ──
  listCart();

  // ── Calculate and display total ──
  const total = calculateTotal();
  console.log(`\n💰 Total: $${total.toFixed(2)}`);

  // ── Remove an item ──
  console.log("\n🔄 Removing one Mouse from cart...");
  console.log(removeFromCart(2).message);

  // ── List the cart again ──
  listCart();

  // ── Calculate total again ──
  const newTotal = calculateTotal();
  console.log(`\n💰 New Total: $${newTotal.toFixed(2)}`);

  // ── Try to remove a non-existent item ──
  console.log("\n🔄 Attempting to remove non-existent product (ID: 99)...");
  console.log(removeFromCart(99).message);

  // ── Try to add a non-existent product ──
  console.log("\n🔄 Attempting to add non-existent product (ID: 99)...");
  console.log(addToCart(99).message);

  console.log("\n" + "=".repeat(60));
  console.log("✅ Shopping Cart Demo Complete!");
  console.log("=".repeat(60) + "\n");
}

// Run the program
main();

module.exports = { addToCart, removeFromCart, listCart, calculateTotal };