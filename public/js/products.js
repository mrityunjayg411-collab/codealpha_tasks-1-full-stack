// Products Page
let allProducts = [];

async function loadProducts(category = 'all') {
    try {
        allProducts = await getProducts(category);
        displayProducts(allProducts);
    } catch (error) {
        console.error('Failed to load products:', error);
    }
}

function displayProducts(products) {
    const container = document.getElementById('productsGrid');
    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<div class="empty-message">No products found</div>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='/images/placeholder.svg'">
            </div>
            <div class="product-content">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div>Stock: ${product.stock}</div>
                <a href="/product/${product.id}">View Details →</a>
            </div>
        `;
        
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            window.location.href = `/product/${product.id}`;
        });
        
        container.appendChild(card);
    });
}

// Category Filter
document.addEventListener('DOMContentLoaded', () => {
    loadProducts('all');

    const categoryRadios = document.querySelectorAll('input[name="category"]');
    categoryRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            loadProducts(e.target.value);
        });
    });
});
