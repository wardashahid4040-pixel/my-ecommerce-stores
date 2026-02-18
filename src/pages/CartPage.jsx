import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  // Calculate Subtotal
  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-gray-100 p-6 rounded-full mb-4 text-gray-400">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500 mt-2 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black mb-10 uppercase tracking-tighter">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Side: Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-contain rounded-lg bg-gray-50 p-2" />
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 truncate">{item.title}</h3>
                <p className="text-blue-600 font-bold">${item.price}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-xl">
                <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-blue-600 transition">
                  <Minus size={16} />
                </button>
                <span className="font-bold w-4 text-center">{item.quantity || 1}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-blue-600 transition">
                  <Plus size={16} />
                </button>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-gray-400 hover:text-red-500 p-2 transition"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-bold mt-4 hover:underline text-sm">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        {/* Right Side: Order Summary */}
        <div className="bg-white border border-gray-100 p-8 rounded-3xl h-fit sticky top-24 shadow-sm">
          <h2 className="text-xl font-black mb-6 uppercase tracking-tighter">Summary</h2>
          <div className="space-y-4 border-b pb-6 text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600 font-bold uppercase text-xs">Free</span>
            </div>
          </div>
          <div className="flex justify-between py-6">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-black text-blue-600">${subtotal.toFixed(2)}</span>
          </div>
          <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-gray-200">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;