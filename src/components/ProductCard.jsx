import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  if (!product) return null; // Safety check

  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square mb-4">
          <img src={product.image} alt="" className="h-full w-full object-contain" />
        </div>
        <h3 className="font-bold text-sm truncate">{product.title}</h3>
      </Link>
      <div className="flex justify-between items-center mt-4">
        <span className="font-bold">${product.price}</span>
        <button 
          onClick={() => addToCart(product)}
          className="bg-black text-white px-4 py-2 rounded-lg text-xs"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;