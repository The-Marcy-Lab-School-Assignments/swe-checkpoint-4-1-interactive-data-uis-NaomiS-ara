
const productsList = document.querySelector("#products-list");
const productsCount = document.querySelector("#product-count");

export const renderProducts = (products) => {
  productsList.innerHTML = "";
  productsCount.textContent = products.length;

  products.forEach((product) => {
    const productLi = document.createElement("li");
    productLi.dataset.productId = product.id;

    const productImg = document.createElement("img");
    productImg.src = product.thumbnail;
    productImg.alt = product.title;

    const productTitle = document.createElement("h3");
    productTitle.textContent = product.title;

    const productPrice = document.createElement("p");
    productPrice.textContent = `$${product.price}`;

    productLi.append(productImg, productTitle, productPrice);
    productsList.append(productLi);
  });
};




export const renderProductDetails = (product) => {
  const section = document.querySelector('#product-details');

  const title = document.querySelector('#product-title');
  const img = document.querySelector('#product-thumbnail');
  const price = document.querySelector('#product-price');
  const description = document.querySelector('#product-description');
  const rating = document.querySelector('#product-rating');

  section.classList.remove('hidden'); 

  title.textContent = product.title;
  img.src = product.thumbnail;
  img.alt = product.title;
  price.textContent = product.price;
  description.textContent = product.description;
  rating.textContent = product.rating;
};
