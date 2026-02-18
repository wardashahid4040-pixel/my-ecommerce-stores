import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext'; // Add this back
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import './index.css';
// Add the import
import ProductDetails from './pages/ProductDetails';

// Add the Route inside <Routes>
<Route path="/product/:id" element={<ProductDetails />} />

function App() {
  return (
    <CartProvider> {/* Wrap the Router */}
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;