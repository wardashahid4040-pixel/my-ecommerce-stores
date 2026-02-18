import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { ShoppingBag, Store } from 'lucide-react'; // This is your logo/icon

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        
        {/* Logo Section - SWIFT SHOP */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-2 rounded-lg text-white group-hover:bg-blue-700 transition">
            <Store size={24} /> {/* This is the Logo Icon */}
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-gray-900">
            Swift<span className="text-blue-600">Shop</span>
          </span>
        </Link>

        {/* Cart Section - Spaced out */}
        <div className="flex items-center gap-6">
          <Link to="/" className="hidden sm:block text-sm font-bold text-gray-600 hover:text-blue-600 transition">
            Home
          </Link>
          
          <Link to="/cart" className="relative group flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full hover:bg-gray-100 transition">
            <ShoppingBag size={20} className="text-gray-700 group-hover:text-blue-600 transition" />
            <span className="text-sm font-bold text-gray-700">Cart</span>
            
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;