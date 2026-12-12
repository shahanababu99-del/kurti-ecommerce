import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import Message from '../components/Message';
import { FiTrash2 } from 'react-icons/fi';

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = async (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[60vh]">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <Message>
          Your cart is empty <Link to="/shop" className="font-bold text-pink-600 hover:text-pink-800 ml-2">Go Back To Shop</Link>
        </Message>
      ) : (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-2/3">
            <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-100">
              <ul className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <li key={item._id} className="p-4 sm:p-6 hover:bg-gray-50 transition duration-150">
                    <div className="flex items-center">
                      <div className="w-24 h-24 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-md shadow-sm" />
                      </div>
                      <div className="ml-6 flex-1 flex flex-col justify-between">
                        <div className="flex justify-between w-full">
                          <Link to={`/product/${item._id}`} className="font-medium text-lg text-gray-900 hover:text-pink-600 truncate mr-4">
                            {item.name}
                          </Link>
                          <p className="font-bold text-gray-900 text-lg">₹{item.price}</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <select
                            className="bg-white border text-gray-700 py-1 px-3 rounded leading-tight focus:outline-none focus:border-pink-500 text-sm shadow-sm"
                            value={item.qty}
                            onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                          >
                            {[...Array(item.countInStock).keys()].map((x) => (
                              <option key={x + 1} value={x + 1}>
                                {x + 1}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition"
                            onClick={() => removeFromCartHandler(item._id)}
                          >
                            <FiTrash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="md:w-1/3">
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 shadow-inner">
              <h2 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-4 mb-4">
                Order Summary
              </h2>
              <div className="flex justify-between mb-2 text-gray-600">
                <span>Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</span>
                <span className="font-medium text-gray-900">
                  ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-6 mt-2 italic">Shipping & taxes calculated at checkout.</p>
              
              <button
                type="button"
                disabled={cartItems.length === 0}
                className={`w-full py-4 text-center font-bold text-white rounded-xl shadow-md transition duration-300 ${
                  cartItems.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-pink-600 hover:bg-pink-700 hover:shadow-lg'
                }`}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
