import { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ArrowLeft, Star, ShieldCheck } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center py-20 animate-pulse">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition">
        <ArrowLeft size={20} /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-center bg-gray-50 rounded-2xl p-12">
          <img src={product.image} alt="" className="max-h-[400px] object-contain mix-blend-multiply" />
        </div>

        <div className="flex flex-col">
          <span className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mb-2">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{product.title}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-orange-500 bg-orange-50 px-3 py-1 rounded-full text-sm font-bold">
              <Star size={16} fill="currentColor" /> {product.rating?.rate}
            </div>
            <span className="text-gray-400 text-sm">{product.rating?.count} Reviews</span>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
          
          <div className="mt-auto pt-8 border-t flex items-center justify-between">
            <span className="text-4xl font-black text-gray-900">${product.price}</span>
            <button 
              onClick={() => addToCart(product)}
              className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-gray-200"
            >
              Add to Bag
            </button>
          </div>
          
          <div className="mt-6 flex items-center gap-2 text-gray-400 text-xs italic">
            <ShieldCheck size={16} /> 2-year warranty and free returns included.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;