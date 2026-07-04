# CodeAlpha E-Commerce Store

A full-featured e-commerce platform built with Express.js backend and vanilla HTML/CSS/JavaScript frontend.

## Features

- **Product Listings**: Browse products by category (Electronics, Accessories)
- **Product Details**: View detailed product information with images, descriptions, ratings, and reviews
- **Shopping Cart**: Add, remove, and manage items in your cart
- **User Authentication**: User registration and login with secure password hashing
- **Order Processing**: Complete checkout with shipping address and payment method selection
- **Order History**: View past orders and their details
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

**Backend:**
- Node.js with Express.js
- SQLite database with Sequelize ORM
- bcryptjs for password hashing
- JWT for authentication

**Frontend:**
- HTML5
- CSS3 with responsive design
- Vanilla JavaScript (no frameworks)

## Project Structure

```
CodeAlpha_EcommerceStore/
├── models/              # Database models
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   ├── Order.js
│   ├── OrderItem.js
│   └── index.js
├── routes/              # API routes
│   ├── auth.js         # Authentication routes
│   ├── products.js     # Product routes
│   ├── cart.js         # Shopping cart routes
│   └── orders.js       # Order routes
├── views/              # HTML pages
│   ├── index.html
│   ├── products.html
│   ├── product-detail.html
│   ├── cart.html
│   ├── checkout.html
│   ├── orders.html
│   ├── login.html
│   └── register.html
├── public/             # Static files
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js      # API helper functions
│   │   ├── index.js
│   │   ├── products.js
│   │   ├── product-detail.js
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   ├── orders.js
│   │   ├── login.js
│   │   └── register.js
│   └── images/         # Product images (placeholder)
├── server.js           # Main server file
├── package.json        # Dependencies
└── .env               # Environment variables
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Clone or download the project**

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables** (optional)
Edit `.env` file to change:
- `PORT` (default: 3000)
- `JWT_SECRET` (for production)
- `SESSION_SECRET` (for production)

4. **Start the server**
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

5. **Access the application**
Open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### Products
- `GET /api/products` - Get all products
- `GET /api/products?category=Electronics` - Get products by category
- `GET /api/products/:id` - Get product details
- `GET /api/products/categories/all` - Get all categories

### Shopping Cart (requires authentication)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:cartId` - Update cart item quantity
- `DELETE /api/cart/:cartId` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

### Orders (requires authentication)
- `POST /api/orders/create` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details

## Sample Products

The application comes pre-loaded with sample products:
- Wireless Headphones
- USB-C Cable
- Phone Case
- Screen Protector
- Portable Charger
- Bluetooth Speaker

## Database

The application uses SQLite with automatic schema creation. Database file is stored as `ecommerce.db` in the project root.

### Tables:
- **Users**: User account information
- **Products**: Product catalog
- **Carts**: Shopping cart items
- **Orders**: Customer orders
- **OrderItems**: Individual items in orders

## Security Features

- Password hashing with bcryptjs
- Session management for user authentication
- JWT token support
- CORS protection
- Input validation

## Usage Guide

### For Customers:

1. **Register/Login**
   - Click "Login" in the top navigation
   - New users can click "Register here" to create an account

2. **Browse Products**
   - Navigate to "Products" page
   - Filter by category or view all products
   - Click on any product to see details

3. **Shopping**
   - On product detail page, select quantity and click "Add to Cart"
   - View your cart by clicking the cart icon in navigation
   - Proceed to checkout

4. **Checkout**
   - Enter shipping address
   - Select payment method
   - Click "Place Order"

5. **View Orders**
   - Click "Orders" in the navigation (must be logged in)
   - View order history with status and details

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Product reviews and ratings from customers
- Wishlist functionality
- Admin panel for product management
- Search functionality
- Product inventory tracking
- Email notifications
- Order tracking system
- User profile management

## Troubleshooting

**Port already in use**
- Change the PORT in `.env` or run on a different port:
```bash
PORT=3001 npm start
```

**Database errors**
- Delete `ecommerce.db` and restart the server to reset the database

**CORS errors**
- Make sure the frontend is running on the same origin or adjust CORS settings in server.js

## Development Notes

- The application uses browser localStorage for storing JWT tokens
- Cart data is stored server-side per user session
- Products are seeded automatically on first run
- All passwords are hashed using bcryptjs (10 salt rounds)

## License

MIT

## Support

For issues or questions, please refer to the documentation or create an issue in the project repository.
