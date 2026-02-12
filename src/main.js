import { getProducts, getProductById, searchProducts } from './fetch-helpers.js';
import { renderProducts, renderProductDetails } from './dom-helpers.js';

const productsList = document.querySelector('#products-list');
const searchForm = document.querySelector('#search-form');
const errorMessage = document.querySelector('#error-message');

// Show error message
const showError = (message) => {
  errorMessage.textContent = message;
};

// Clear previous error
const clearError = () => {
  errorMessage.textContent = '';
};

// =====================
// Part 1 — Load all products on page load
// =====================
getProducts().then(({ data, error }) => {
  if (error) {
    showError(error.message);
  } else {
    clearError();
    renderProducts(data);
  }
});

// =====================
// Part 2 — Product click (event delegation)
// =====================
productsList.addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (!li) return;

  clearError();

  const id = li.dataset.id;

  getProductById(id).then(({ data, error }) => {
    if (error) {
      showError(error.message);
    } else {
      renderProductDetails(data);
    }
  });
});

// =====================
// Part 3 — Search form (async/await)
// =====================
searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearError();

  const formData = new FormData(searchForm);
  const query = formData.get('search');

  const { data, error } = await searchProducts(query);

  if (error) {
    showError(error.message);
  } else {
    renderProducts(data);
    searchForm.reset();
  }
});
