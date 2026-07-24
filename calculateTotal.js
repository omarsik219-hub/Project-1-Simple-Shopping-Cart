const cart = require("../data/cart");

/**
 * Calculates the total price of all items in the cart.
 * @returns {number} - The total price
 */
function calculateTotal() {
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
  });

  // Round to 2 decimal places
  return Math.round(total * 100) / 100;
}

module.exports = calculateTotal;