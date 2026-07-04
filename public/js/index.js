// Index Page - Featured Products
async function loadFeaturedProducts() {
    try {
        const products = await getProducts();
        const featured = products.slice(0, 6); // Get first 6 products
        
        const container = document.getElementById('featuredProducts');
        container.innerHTML = '';

        featured.forEach(product => {
            const productCard = createProductCard(product);
            container.appendChild(productCard);
        });
    } catch (error) {
        console.error('Failed to load products:', error);
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const categoryClass = product.category.toLowerCase();
    const placeholder = `
        <div class="product-placeholder ${categoryClass}">
            ${product.name}
        </div>
    `;
    
    card.innerHTML = `
        <div class="product-image">
            ${placeholder}
        </div>
        <div class="product-content">
            <div class="product-name">${product.name}</div>
            <div class="product-price">$${product.price}</div>
            <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
            <a href="/product/${product.id}">View Details →</a>
        </div>
    `;
    
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        window.location.href = `/product/${product.id}`;
    });
    
    return card;
}

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
});
