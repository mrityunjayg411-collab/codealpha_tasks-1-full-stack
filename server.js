require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));

// Serve views
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/products', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'products.html'));
});

app.get('/product/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'product-detail.html'));
});

app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'cart.html'));
});

app.get('/checkout', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'checkout.html'));
});

app.get('/orders', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'orders.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

// Initialize database and start server
// Helper to start server and retry on EADDRINUSE
function startServer(port, maxAttempts = 10, attempt = 0) {
  const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} in use, trying port ${port + 1}...`);
      server.close?.();
      if (attempt + 1 < maxAttempts) {
        startServer(port + 1, maxAttempts, attempt + 1);
      } else {
        console.error('Max retry attempts reached. Exiting.');
        process.exit(1);
      }
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}

db.sequelize.sync({ alter: true }).then(() => {
  console.log('Database synchronized');

  // Seed products if empty
  db.Product.count().then(count => {
    if (count === 0) {
      const sampleProducts = [
        {
          name: 'Wireless Headphones',
          description: 'High-quality wireless headphones with noise cancellation',
          price: 79.99,
          category: 'Electronics',
          stock: 50,
          image: '/images/headphones.svg',
          rating: 4.5,
          reviews: 125
        },
        {
          name: 'USB-C Cable',
          description: 'Durable 2-meter USB-C charging and data cable',
          price: 12.99,
          category: 'Accessories',
          stock: 200,
          image: '/images/cable.svg',
          rating: 4.2,
          reviews: 87
        },
        {
          name: 'Phone Case',
          description: 'Protective phone case with shock absorption',
          price: 24.99,
          category: 'Accessories',
          stock: 150,
          image: '/images/case.svg',
          rating: 4.7,
          reviews: 203
        },
        {
          name: 'Screen Protector',
          description: 'Tempered glass screen protector for smartphones',
          price: 9.99,
          category: 'Accessories',
          stock: 300,
          image: '/images/protector.svg',
          rating: 4.3,
          reviews: 156
        },
        {
          name: 'Portable Charger',
          description: '20000mAh portable power bank with fast charging',
          price: 34.99,
          category: 'Electronics',
          stock: 75,
          image: '/images/charger.svg',
          rating: 4.6,
          reviews: 342
        },
        {
          name: 'Bluetooth Speaker',
          description: 'Waterproof Bluetooth speaker with 360-degree sound',
          price: 49.99,
          category: 'Electronics',
          stock: 60,
          image: '/images/speaker.svg',
          rating: 4.4,
          reviews: 218
        }
      ];
      
      db.Product.bulkCreate(sampleProducts).then(() => {
        console.log('Sample products seeded');
      });
    }
  });

  // Start server with retry on port conflict
  const preferredPort = parseInt(process.env.PORT, 10) || PORT;
  startServer(preferredPort);
}).catch(err => {
  console.error('Database sync error:', err);
});

module.exports = app;
