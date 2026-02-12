export const fetchData = (url) => {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Request failed');
      }
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};


// Get all products
export const getProducts = () => {
  return fetchData('https://dummyjson.com/products')
    .then(({ data, error }) => {
      if (error) return { data: null, error };
      return { data: data.products, error: null };
    });
};


// Get one product
export const getProductById = (id) => {
  return fetchData(`https://dummyjson.com/products/${id}`);
};


// Search products
export const searchProducts = async (query) => {
  try {
    const response = await fetch(`https://dummyjson.com/products/search?q=${query}`);

    if (!response.ok) {
      throw new Error('Search request failed');
    }

    const json = await response.json();

    return { data: json.products, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
