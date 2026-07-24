const cart = require("../data/cart");

/**
 * Logs all items in the cart to the console.
 * If the cart is empty, logs a message.
 */
function listCart() {
  if (cart.length === 0) {
    console.log("🛒 Your cart is empty.");
    return;
  }

  console.log("\n🛒 Your Cart:");
  console.log("─".repeat(50));
  console.log(`  ${"Item".padEnd(20)} ${"Qty".padEnd(6)} ${"Price".padEnd(10)} ${"Total".padEnd(10)}`);
  console.log("─".repeat(50));

  cart.forEach((item) => {
    const itemTotal = (item.price * item.quantity).toFixed(2);
    console.log(
      `  ${item.name.padEnd(20)} ${String(item.quantity).padEnd(6)} $${item.price.toFixed(2).padEnd(10)} $${itemTotal.padEnd(10)}`
    );
  });

  console.log("─".repeat(50));
}

module.exports = listCart;