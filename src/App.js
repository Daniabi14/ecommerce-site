import React, { useState } from "react";
import "./App.css";

// Put this at the top of App.js, replace your old productsData

const productsData = [
  {
    id: 1,
    name: "Samsung Galaxy S23",
    price: 74999,
    description: "5G, 8GB RAM, 256GB Storage, Triple Camera",
    image:
      "https://via.placeholder.com/200x150?text=Samsung+Galaxy+S23",
  },
  {
    id: 2,
    name: "Apple iPhone 15",
    price: 89999,
    description: "128GB Storage, Super Retina Display",
    image:
      "https://via.placeholder.com/200x150?text=iPhone+15",
  },
  {
    id: 3,
    name: "HP Pavilion Laptop",
    price: 62999,
    description: "Intel i5, 16GB RAM, 512GB SSD, 15.6 inch",
    image:
      "https://via.placeholder.com/200x150?text=HP+Laptop",
  },
  {
    id: 4,
    name: "Boat Rockerz Headphones",
    price: 1999,
    description: "Bluetooth, Deep Bass, 20H Battery",
    image:
      "https://via.placeholder.com/200x150?text=Headphones",
  },
  {
    id: 5,
    name: "Fastrack Smart Watch",
    price: 3499,
    description: "Heart Rate, SpO2, Sports Modes",
    image:
      "https://via.placeholder.com/200x150?text=Smart+Watch",
  },
  {
    id: 6,
    name: "Nike Running Shoes",
    price: 4999,
    description: "Lightweight, Comfortable, Sports Wear",
    image:
      "https://via.placeholder.com/200x150?text=Running+Shoes",
  },
  {
    id: 7,
    name: "Dell 24\" Monitor",
    price: 12999,
    description: "Full HD, IPS Panel, HDMI",
    image:
      "https://via.placeholder.com/200x150?text=Dell+Monitor",
  },
  {
    id: 8,
    name: "USB-C Power Bank 20000mAh",
    price: 2499,
    description: "Fast Charging, Dual Output",
    image:
      "https://via.placeholder.com/200x150?text=Power+Bank",
  },
];
function Navbar({ currentPage, onNavigate, cartCount, isLoggedIn }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => onNavigate("home")}>
        MyEcommerce
      </div>
      <div className="navbar-links">
        <button
          className={currentPage === "home" ? "active" : ""}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>
        <button
          className={currentPage === "products" ? "active" : ""}
          onClick={() => onNavigate("products")}
        >
          Products
        </button>
        <button
          className={currentPage === "cart" ? "active" : ""}
          onClick={() => onNavigate("cart")}
        >
          Cart ({cartCount})
        </button>
        <button
          className={currentPage === "login" ? "active" : ""}
          onClick={() => onNavigate("login")}
        >
          {isLoggedIn ? "Profile" : "Login"}
        </button>
      </div>
    </nav>
  );
}

function HomePage({ onShopNow }) {
  return (
    <div className="home-container">
      <div className="home-overlay">
        <h1>Welcome to MyEcommerce</h1>
        <p>Your one-stop online shopping destination.</p>
        <button className="primary-btn" onClick={onShopNow}>
          Shop Now
        </button>
      </div>
    </div>
  );
}

function LoginPage({ onLogin, user }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple dummy login
    if (email && password) {
      onLogin({ name: email.split("@")[0], email });
    } else {
      alert("Please enter email and password");
    }
  };

  if (user) {
    return (
      <div className="page-container">
        <h2>Welcome, {user.name}</h2>
        <p>You are logged in as: {user.email}</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button className="primary-btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

function ProductList({ products, onAddToCart }) {
  return (
    <div className="page-container">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="product-desc">{p.description}</p>
            <p className="product-price">₹{p.price}</p>
            <button
              className="primary-btn"
              onClick={() => onAddToCart(p)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CartPage({ cart, onRemoveFromCart, onGoToPayment }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.qty}</p>
            </div>
            <button
              className="secondary-btn"
              onClick={() => onRemoveFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <p>
          <strong>Total: ₹{total}</strong>
        </p>
        <button className="primary-btn" onClick={onGoToPayment}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

function PaymentPage({ cart, onPaymentSuccess }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [address, setAddress] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();
    if (!cardName || !cardNumber || !cvv || !address) {
      alert("Please fill all payment details");
      return;
    }
    alert("Payment Successful!");
    onPaymentSuccess();
  };

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <h2>Payment</h2>
        <p>No items in cart.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Payment</h2>
      <p>
        Order Total: <strong>₹{total}</strong>
      </p>
      <form className="form" onSubmit={handlePayment}>
        <label>
          Name on Card
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </label>
        <label>
          Card Number
          <input
            type="text"
            maxLength={16}
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </label>
        <label>
          CVV
          <input
            type="password"
            maxLength={4}
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
          />
        </label>
        <label>
          Shipping Address
          <textarea
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </label>
        <button className="primary-btn" type="submit">
          Pay Now
        </button>
      </form>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage("home");
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePaymentSuccess = () => {
    setCart([]);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <HomePage
            onShopNow={() => setCurrentPage("products")}
          />
        );
      case "login":
        return <LoginPage onLogin={handleLogin} user={user} />;
      case "products":
        return (
          <ProductList
            products={productsData}
            onAddToCart={handleAddToCart}
          />
        );
      case "cart":
        return (
          <CartPage
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onGoToPayment={() => setCurrentPage("payment")}
          />
        );
      case "payment":
        return (
          <PaymentPage
            cart={cart}
            onPaymentSuccess={handlePaymentSuccess}
          />
        );
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cart.reduce(
          (sum, item) => sum + item.qty,
          0
        )}
        isLoggedIn={!!user}
      />
      {renderPage()}
    </div>
  );
}

export default App;
