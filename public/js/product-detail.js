// Product Detail Page
function getProductIdFromURL() {
    const pathParts = window.location.pathname.split('/');
    return pathParts[2];
}

async function loadProductDetail() {
    const productId = getProductIdFromURL();
    
    if (!productId) {
        window.location.href = '/products';
        return;
    }

    try {
        const product = await getProduct(productId);
        displayProductDetail(product);
    } catch (error) {
        console.error('Failed to load product:', error);
        window.location.href = '/products';
    }
}

function displayProductDetail(product) {
    const imageContainer = document.querySelector('.product-image');
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name;
    img.onerror = () => img.src = '/images/placeholder.svg';
    imageContainer.innerHTML = '';
    imageContainer.appendChild(img);
    
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productPrice').textContent = `$${product.price}`;
    document.getElementById('productRating').textContent = `⭐ ${product.rating}`;
    document.getElementById('productReviews').textContent = product.reviews;
    document.getElementById('productStock').textContent = `Stock: ${product.stock} available`;

    const addBtn = document.getElementById('addToCartBtn');
    if (product.stock === 0) {
        addBtn.disabled = true;
        addBtn.textContent = 'Out of Stock';
    }
}

async function handleAddToCart() {
    if (!isLoggedIn()) {
        alert('Please login to add items to cart');
        window.location.href = '/login';
        return;
    }

    try {
        const quantity = parseInt(document.getElementById('quantity').value);
        
        if (quantity <= 0) {
            alert('Quantity must be at least 1');
            return;
        }

        await addToCart(productId, quantity);
        alert('Added to cart successfully!');
        updateCartCount();
    } catch (error) {
        console.error('Failed to add to cart:', error);
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadProductDetail();

    const addBtn = document.getElementById('addToCartBtn');
    addBtn.addEventListener('click', handleAddToCart);

    const quantityInput = document.getElementById('quantity');
    quantityInput.addEventListener('change', (e) => {
        const stock = parseInt(document.getElementById('productStock').textContent.split(': ')[1]);
        if (parseInt(e.target.value) > stock) {
            e.target.value = stock;
        }
    });
});
