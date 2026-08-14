async function fetchProducts() {
  const container = document.getElementById('products-container');

  try {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    container.innerHTML = '';
    data.products.forEach(product => {
      const cardHTML = `
        <div class="product-card">
          <div class="image-container">
            <img src="${product.thumbnail}" alt="${product.title}" loading="lazy" />
          </div>
          <h2 class="product-title">${product.title}</h2>
          <div class="rating-price">
            <span class="star">⭐</span> ${product.rating} | $${product.price.toFixed(2)}
          </div>
          <div class="meta-info">
            <div><strong>Availability:</strong> ${product.availabilityStatus || 'In Stock'}</div>
            <div><strong>Stock Left:</strong> ${product.stock}</div>
            <div><strong>Reviews:</strong> ${product.reviews ? product.reviews.length : 3}</div>
          </div>
        </div>
      `;
      container.insertAdjacentHTML('beforeend', cardHTML);
    });
  } catch (error) {
    console.error('Error fetching product data:', error);
    container.innerHTML = '<p class="loading-text">Failed to load products. Please try again later.</p>';
  }
}
fetchProducts();