const products = require("../data/products");
const cart = require("../data/cart");


function addToCart(productId) {
  // Find the product in the products list
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return { success: false, message: `Product with ID ${productId} not found.` };
  }

  // Check if product already exists in cart
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    // Increment quantity
    existingItem.quantity += 1;
    return {
      success: true,
      message: `Added another "${product.name}" to cart. Quantity: ${existingItem.quantity}`,
      cart: cart,
    };
  } else {
    // Add new item to cart with quantity 1
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
    return {
      success: true,
      message: `Added "${product.name}" to cart.`,
      cart: cart,
    };
  }
}

module.exports = addToCart;