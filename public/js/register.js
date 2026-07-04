// Register Page
async function handleRegister(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    try {
        await register(username, email, password, confirmPassword);
        alert('Registration successful! Please login.');
        window.location.href = '/login';
    } catch (error) {
        console.error('Registration failed:', error);
    }
}

// Redirect if already logged in
if (isLoggedIn()) {
    window.location.href = '/';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registerForm');
    form.addEventListener('submit', handleRegister);
});
