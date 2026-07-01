// Select all "Add to Cart" buttons
const buttons = document.querySelectorAll('button');

// Create a simple cart array
let cart = [];

buttons.forEach(button => {
  button.addEventListener('click', (event) => {
    const productName = event.target.previousElementSibling.previousElementSibling.textContent;
    cart.push(productName);
    alert(`${productName} added to cart!`);
    console.log(cart); // Check cart contents in the console
  });
});
