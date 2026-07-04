// Checkout Page
async function loadCheckout() {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    try {
        const cartData = await getCart();
        displayCheckoutSummary(cartData);
    } catch (error) {
        console.error('Failed to load cart:', error);
        window.location.href = '/login';
    }
}

function displayCheckoutSummary(cartData) {
    const itemsContainer = document.getElementById('orderItems');
    itemsContainer.innerHTML = '';

    if (!cartData.items || cartData.items.length === 0) {
        window.location.href = '/cart';
        return;
    }

    cartData.items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'summary-item';
        itemDiv.innerHTML = `
            <span>${item.Product.name} x ${item.quantity}</span>
            <span>$${(item.Product.price * item.quantity).toFixed(2)}</span>
        `;
        itemsContainer.appendChild(itemDiv);
    });

    const subtotal = cartData.total;
    const total = subtotal + 5; // Adding shipping cost

    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

async function handleCheckout(e) {
    e.preventDefault();

    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    try {
        const address = document.getElementById('address').value;
        const city = document.getElementById('city').value;
        const postalCode = document.getElementById('postalCode').value;
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

        const shippingAddress = `${address}, ${city}, ${postalCode}`;

        const order = await createOrder(shippingAddress, paymentMethod);
        alert('Order placed successfully! Order ID: ' + order.order.id);
        updateCartCount();
        window.location.href = '/orders';
    } catch (error) {
        console.error('Failed to place order:', error);
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadCheckout();

    const form = document.getElementById('checkoutForm');
    form.addEventListener('submit', handleCheckout);
});
