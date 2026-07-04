// Login Page
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const result = await login(email, password);
        setToken(result.token);
        alert('Login successful!');
        updateNavigation();
        window.location.href = '/';
    } catch (error) {
        console.error('Login failed:', error);
    }
}

// Redirect if already logged in
if (isLoggedIn()) {
    window.location.href = '/';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', handleLogin);
});
