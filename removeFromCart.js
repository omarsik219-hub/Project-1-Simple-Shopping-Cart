const cart = require("../data/cart");

/**
 * Removes a product from the cart by its ID.
 * If quantity > 1, decrements quantity. If quantity === 1, removes the item.
 * @param {number} productId - The ID of the product to remove
 * @returns {object} - Status message and cart details
 */
function removeFromCart(productId) {
  // Find the item in the cart
  const itemIndex = cart.findIndex((item) => item.id === productId);

  if (itemIndex === -1) {
    return { success: false, message: `Product with ID ${productId} not found in cart.` };
  }

  const item = cart[itemIndex];

  if (item.quantity > 1) {
    // Decrement quantity
    item.quantity -= 1;
    return {
      success: true,
      message: `Removed one "${item.name}" from cart. Remaining: ${item.quantity}`,
      cart: cart,
    };
  } else {
    // Remove item entirely
    const removedItemName = item.name;
    cart.splice(itemIndex, 1);
    return {
      success: true,
      message: `Removed "${removedItemName}" from cart.`,
      cart: cart,
    };
  }
}

module.exports = removeFromCart;