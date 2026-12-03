const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

const cartMessage = document.createElement("p");
cartMessage.setAttribute("role", "alert");
cartMessage.setAttribute("aria-live", "polite");
addProductButton.insertAdjacentElement("afterend", cartMessage);

const products = [];
let nextProductId = 1;


//=======================Calculate Total Price=======================

// Calculate the total price based on each product's price and quantity
function renderTotal() {
  const totalCents = products.reduce(
    (total, product) => total + product.priceCents * product.quantity,
    0,
  );

  // Convert cents to dollars and display the total with two decimal places
  totalPriceSpan.textContent = (totalCents / 100).toFixed(2);
}


//=======================Display Shopping Cart=======================

// Dynamically display all products in the shopping cart
function renderCart() {

  // Clear the existing cart to prevent duplicate items
  cart.replaceChildren();

  // Loop through the products array and create a list item for each product
  products.forEach(function (product) {
    const item = document.createElement("li");
    item.className = "cart-item";
    item.dataset.productId = String(product.id);

    // Create a description containing the product name and price
    const description = document.createElement("span");
    description.textContent = `${product.name} - $${(product.priceCents / 100).toFixed(2)} each`;

    // Create an input field to allow users to update the quantity
    const quantityInput = document.createElement("input");
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.step = "1";
    quantityInput.value = String(product.quantity);
    quantityInput.className = "quantity-input";
    quantityInput.setAttribute("aria-label", `Quantity for ${product.name}`);

    // Create a button to remove the product from the cart
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-item";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${product.name}`);

    // Add the description, quantity input, and remove button to the list item
    item.append(description, quantityInput, removeButton);

    // Add the list item to the shopping cart
    cart.appendChild(item);
  });

  // Update the total price after displaying the products
  renderTotal();
}


//=======================Add Product=======================

// Add a new product when the user clicks the Add Product button
addProductButton.addEventListener("click", function () {

  // Get the product name and price from the input fields
  const name = productNameInput.value.trim();
  const priceValue = productPriceInput.value.trim();
  const price = Number(priceValue);

  // Validate that the product name is not empty
  if (!name) {
    cartMessage.textContent = "Enter a product name.";
    productNameInput.focus();
    return;
  }

  // Validate that the price is a valid, non-negative number
  if (
    priceValue === "" ||
    !Number.isFinite(price) ||
    price < 0 ||
    price > Number.MAX_SAFE_INTEGER / 100
  ) {
    cartMessage.textContent = "Enter a valid price of 0 or more.";
    productPriceInput.focus();
    return;
  }

  // Convert the price to cents to reduce decimal calculation errors
  const priceCents = Math.round(price * 100);

  // Add the new product to the array with a unique ID and default quantity of 1
  products.push({
    id: nextProductId++,
    name,
    priceCents,
    quantity: 1,
  });

  // Clear the validation message and input fields
  cartMessage.textContent = "";
  productNameInput.value = "";
  productPriceInput.value = "";

  // Refresh the cart and return focus to the product name input
  renderCart();
  productNameInput.focus();
});


//=======================Update Product Quantity=======================

// Listen for quantity changes inside the shopping cart
cart.addEventListener("input", function (event) {

  // Make sure the event target is a DOM element
  if (!(event.target instanceof Element)) {
    return;
  }

  // Check if the user is interacting with a quantity input
  const quantityInput = event.target.closest(".quantity-input");
  if (!quantityInput) {
    return;
  }

  // Find the corresponding product using its unique ID
  const item = quantityInput.closest(".cart-item");
  const product = products.find(
    (entry) => entry.id === Number(item.dataset.productId),
  );

  const quantity = Number(quantityInput.value);

  // Validate that the quantity is a positive whole number
  if (!product || !Number.isSafeInteger(quantity) || quantity < 1) {
    cartMessage.textContent = "Quantity must be a whole number greater than 0.";
    return;
  }

  // Update the product quantity in the array
  product.quantity = quantity;

  // Clear the error message and recalculate the total price
  cartMessage.textContent = "";
  renderTotal();
});


//=======================Restore Invalid Quantity=======================

// Validate the quantity when the user finishes editing the input
cart.addEventListener("change", function (event) {

  if (!(event.target instanceof Element)) {
    return;
  }

  // Check if the changed element is a quantity input
  const quantityInput = event.target.closest(".quantity-input");
  if (!quantityInput) {
    return;
  }

  // Find the corresponding product in the array
  const item = quantityInput.closest(".cart-item");
  const product = products.find(
    (entry) => entry.id === Number(item.dataset.productId),
  );

  // Restore the last valid quantity if the user enters an invalid value
  if (
    product &&
    (!Number.isSafeInteger(Number(quantityInput.value)) ||
      Number(quantityInput.value) < 1)
  ) {
    quantityInput.value = String(product.quantity);
  }
});


//=======================Remove Product=======================

// Remove a product when the user clicks its Remove button
cart.addEventListener("click", function (event) {

  if (!(event.target instanceof Element)) {
    return;
  }

  // Check if the clicked element is a Remove button
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) {
    return;
  }

  // Find the cart item associated with the Remove button
  const item = removeButton.closest(".cart-item");
  if (!item) {
    return;
  }

  // Get the product ID and find its index in the products array
  const productId = Number(item.dataset.productId);
  const productIndex = products.findIndex((product) => product.id === productId);

  // Stop if the product does not exist
  if (productIndex === -1) {
    return;
  }

  // Remove the product from the array
  products.splice(productIndex, 1);

  // Clear the message and refresh the shopping cart
  cartMessage.textContent = "";
  renderCart();
});


//=======================Initialize Shopping Cart=======================

// Display the initial shopping cart and total price when the page loads
renderCart();