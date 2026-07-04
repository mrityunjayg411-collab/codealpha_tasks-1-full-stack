// Orders Page
async function loadOrders() {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    try {
        const orders = await getOrders();
        displayOrders(orders);
    } catch (error) {
        console.error('Failed to load orders:', error);
        window.location.href = '/login';
    }
}

function displayOrders(orders) {
    const container = document.getElementById('ordersList');
    container.innerHTML = '';

    if (!orders || orders.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <h3>No orders found</h3>
                <p><a href="/products">Start shopping →</a></p>
            </div>
        `;
        return;
    }

    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        const itemsHtml = order.OrderItems.map(item => `
            <div class="order-item">
                <span>${item.Product.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        orderCard.innerHTML = `
            <div class="order-header">
                <span class="order-id">Order #${order.id}</span>
                <span class="order-status ${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-items">
                ${itemsHtml}
            </div>
            <div class="order-footer">
                <span>Total: $${order.totalPrice}</span>
                <span>${new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <p style="margin-top: 10px; font-size: 14px; color: #7f8c8d;">
                Shipping to: ${order.shippingAddress}
            </p>
        `;
        
        container.appendChild(orderCard);
    });
}

// Load orders on page load
document.addEventListener('DOMContentLoaded', loadOrders);
