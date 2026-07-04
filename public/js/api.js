// API Base URL
const API_URL = 'http://localhost:3000/api';

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'API Error');
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        alert(error.message);
        throw error;
    }
}

// Auth Functions
async function login(email, password) {
    return apiCall('/auth/login', 'POST', { email, password });
}

async function register(username, email, password, confirmPassword) {
    return apiCall('/auth/register', 'POST', { username, email, password, confirmPassword });
}

async function logout() {
    return apiCall('/auth/logout', 'POST');
}

async function getCurrentUser() {
    return apiCall('/auth/me');
}

// Product Functions
async function getProducts(category = null) {
    let endpoint = '/products';
    if (category && category !== 'all') {
        endpoint += `?category=${category}`;
    }
    return apiCall(endpoint);
}

async function getProduct(id) {
    return apiCall(`/products/${id}`);
}

async function getCategories() {
    return apiCall('/products/categories/all');
}

// Cart Functions
async function getCart() {
    return apiCall('/cart');
}

async function addToCart(productId, quantity) {
    return apiCall('/cart/add', 'POST', { productId, quantity: parseInt(quantity) });
}

async function updateCartItem(cartId, quantity) {
    return apiCall(`/cart/${cartId}`, 'PUT', { quantity: parseInt(quantity) });
}

async function removeFromCart(cartId) {
    return apiCall(`/cart/${cartId}`, 'DELETE');
}

async function clearCart() {
    return apiCall('/cart', 'DELETE');
}

// Order Functions
async function createOrder(shippingAddress, paymentMethod) {
    return apiCall('/orders/create', 'POST', { shippingAddress, paymentMethod });
}

async function getOrders() {
    return apiCall('/orders');
}

async function getOrder(id) {
    return apiCall(`/orders/${id}`);
}

// Local Storage Functions
function isLoggedIn() {
    return localStorage.getItem('token') !== null;
}

function setToken(token) {
    localStorage.setItem('token', token);
}

function getToken() {
    return localStorage.getItem('token');
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
}

// Cart Count Update
async function updateCartCount() {
    if (isLoggedIn()) {
        try {
            const cartData = await getCart();
            const cartCount = cartData.items.length;
            document.querySelectorAll('.cart-count').forEach(el => {
                el.textContent = cartCount;
            });
        } catch (error) {
            console.log('Not logged in');
        }
    } else {
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = '0';
        });
    }
}

// Update Navigation
async function updateNavigation() {
    const navAuth = document.getElementById('navAuth');
    if (!navAuth) return;

    if (isLoggedIn()) {
        navAuth.innerHTML = `
            <a href="/orders">Orders</a>
            <a href="#" onclick="handleLogout()">Logout</a>
        `;
    } else {
        navAuth.innerHTML = '<a href="/login">Login</a>';
    }

    updateCartCount();
}

async function handleLogout() {
    try {
        await logout();
        localStorage.removeItem('token');
        updateNavigation();
        window.location.href = '/';
    } catch (error) {
        console.error('Logout failed');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', updateNavigation);
