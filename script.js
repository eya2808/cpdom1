// Select all product cards (the inner card-body that contains price, quantity, etc)
const products = document.querySelectorAll('.list-products .card-body .card-body');
const totalPriceEl = document.querySelector('.total');

function updateTotal() {
  let total = 0;
  products.forEach(product => {
    const quantity = parseInt(product.querySelector('.quantity').textContent);
    const unitPrice = parseFloat(
      product.querySelector('.unit-price').textContent.replace('$', '')
    );
    total += quantity * unitPrice;
  });
  totalPriceEl.textContent = total + ' $';
}

// Loop through each product
products.forEach(product => {
  const plusBtn = product.querySelector('.fa-plus-circle');
  const minusBtn = product.querySelector('.fa-minus-circle');
  const quantityEl = product.querySelector('.quantity');
  const deleteBtn = product.querySelector('.fa-trash-alt');
  const heartBtn = product.querySelector('.fa-heart');

  // Increase quantity
  plusBtn.addEventListener('click', () => {
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener('click', () => {
    if (parseInt(quantityEl.textContent) > 0) {
      quantityEl.textContent = parseInt(quantityEl.textContent) - 1;
      updateTotal();
    }
  });

  // Delete product
  deleteBtn.addEventListener('click', () => {
    // Remove the outer card-body div (product container)
    product.parentElement.parentElement.remove();
    updateTotal();
  });

  // Like product
  heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
  });
});

// Initial total calculation
updateTotal();
