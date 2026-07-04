// Cart Page
async function loadCart() {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    try {
        const cartData = await getCart();
        displayCart(cartData);
    } catch (error) {
        console.error('Failed to load cart:', error);
        window.location.href = '/login';
    }
}

function displayCart(cartData) {
    const container = document.getElementById('cartItems');
    container.innerHTML = '';

    if (!cartData.items || cartData.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p><a href="/products">Continue shopping →</a></p>
            </div>
        `;
        document.getElementById('cartTotal').textContent = '$5.00';
        document.getElementById('subtotal').textContent = '$0.00';
        return;
    }

    cartData.items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        
        const categoryClass = item.Product.category.toLowerCase();
        const placeholder = `
            <div class="product-placeholder ${categoryClass}" style="font-size: 12px;">
                ${item.Product.name}
            </div>
        `;
        
        itemDiv.innerHTML = `
            <div class="cart-item-image">
                ${placeholder}
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.Product.name}</div>
                <div class="cart-item-price">$${item.Product.price}</div>
                <div class="cart-item-quantity">
                    Qty: <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                </div>
            </div>
            <div style="text-align: right;">
                <div>$${(item.Product.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });

    const subtotal = cartData.total;
    const total = subtotal + 5; // Adding shipping cost

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

async function updateQuantity(cartId, quantity) {
    try {
        quantity = parseInt(quantity);
        if (quantity <= 0) {
            removeItem(cartId);
            return;
        }
        await updateCartItem(cartId, quantity);
        loadCart();
    } catch (error) {
        console.error('Failed to update quantity:', error);
    }
}

async function removeItem(cartId) {
    try {
        await removeFromCart(cartId);
        loadCart();
        updateCartCount();
    } catch (error) {
        console.error('Failed to remove item:', error);
    }
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCart);
