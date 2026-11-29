// Event delegation for the product list
productList.addEventListener('click', (event) => {
if (event.target.classList.contains('add-to-cart')) {. ///// contains(put here full name of class name
                                                                 we  are looking for )
const productId = event.target.closest('li').dataset.id;
console.log(`Added product ${productId} to cart.`);
}
});