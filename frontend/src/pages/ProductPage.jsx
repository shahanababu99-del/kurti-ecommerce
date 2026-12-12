import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductPage = () => {
  const { id: productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  if (isLoading) return <div className="mt-20"><Loader /></div>;
  if (error) return <div className="mt-20 max-w-7xl mx-auto"><Message variant="danger">{error?.data?.message || error.error}</Message></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="md:flex">
          <div className="md:flex-shrink-0 md:w-1/2 bg-gray-100 flex items-center justify-center p-8">
            <img className="h-96 w-full object-cover rounded-xl shadow-lg" src={product.image} alt={product.name} />
          </div>
          <div className="p-8 md:w-1/2 flex flex-col justify-center">
            <div className="uppercase tracking-wide text-sm text-pink-600 font-bold mb-1">{product.category}</div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-gray-500 text-lg mb-6">{product.caption}</p>
            <p className="mt-2 text-gray-600 mb-8 leading-relaxed text-sm">
              {product.description}
            </p>
            
            <div className="flex items-center justify-between mb-8 border-t border-b py-4 border-gray-100">
              <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${product.countInStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
              </span>
            </div>

            {product.countInStock > 0 && (
              <div className="flex items-center mb-6">
                <span className="mr-4 text-gray-700 font-medium">Quantity:</span>
                <select 
                  className="bg-white border text-gray-700 py-2 px-4 rounded leading-tight focus:outline-none focus:bg-white focus:border-pink-500 shadow-sm"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={addToCartHandler}
              disabled={product.countInStock === 0}
              className={`w-full py-4 text-lg font-bold rounded-xl transition duration-300 shadow-md ${
                product.countInStock === 0 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-pink-600 hover:bg-pink-700 text-white hover:shadow-lg'
              }`}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
