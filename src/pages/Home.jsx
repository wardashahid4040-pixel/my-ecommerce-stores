import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext'; // Import context

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext); // Get the function

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-10">
      <h1 className="text-4xl font-black mb-10 tracking-tighter">COLLECTION</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map(p => (
          <div key={p.id} className="group bg-white border border-gray-100 p-4 rounded-2xl hover:shadow-xl transition-all">
            <div className="aspect-square mb-4 overflow-hidden rounded-lg">
               <img src={p.image} alt="" className="h-full w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <h2 className="font-bold text-sm h-10 overflow-hidden">{p.title}</h2>
            <div className="flex justify-between items-center mt-4">
              <span className="font-black text-lg">${p.price}</span>
              <button 
                onClick={() => addToCart(p)}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 active:scale-95 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;