import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { useValidateCouponMutation } from '../slices/couponsApiSlice';
import { clearCartItems, applyCoupon, removeCoupon } from '../slices/cartSlice';
import Message from '../components/Message';
import Loader from '../components/Loader';
import CheckoutSteps from '../components/CheckoutSteps';
import { FiTag, FiX, FiCheck, FiTruck, FiCreditCard, FiPackage, FiArrowRight } from 'react-icons/fi';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState(null);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();
  const [validateCoupon, { isLoading: validatingCoupon }] = useValidateCouponMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      if (cart.paymentMethod === 'Stripe') {
        navigate(`/payment/stripe/${res._id}`);
      } else {
        navigate(`/order/${res._id}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const applyCouponHandler = async () => {
    try {
      const res = await validateCoupon({ code: couponCode }).unwrap();
      dispatch(applyCoupon(res));
      setCouponError(null);
      setCouponCode('');
    } catch (err) {
      setCouponError(err?.data?.message || 'Invalid coupon');
      dispatch(removeCoupon());
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <CheckoutSteps step1 step2 step3 step4 />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-10">
        <div className="lg:col-span-2 space-y-10">
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-secondary transition-all hover:shadow-xl group">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
              <FiTruck className="text-primary" /> Delivery Sanctuary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-secondary/30 rounded-3xl border border-secondary">
               <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Recipient</label>
                    <p className="text-gray-900 font-serif font-bold text-lg">{cart.shippingAddress.fullName}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact</label>
                    <p className="text-gray-700 font-medium text-sm">{cart.shippingAddress.phone}</p>
                  </div>
               </div>
               <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shipping Destination</label>
                    <p className="text-gray-700 leading-relaxed font-medium">
                      {cart.shippingAddress.address}<br />
                      {cart.shippingAddress.city}, {cart.shippingAddress.postalCode}
                    </p>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-secondary transition-all hover:shadow-xl group">
             <div className="flex justify-between items-center mb-8">
               <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-3">
                 <FiCreditCard className="text-primary" /> Settlement Method
               </h2>
               <Link to="/payment" className="text-xs font-bold text-primary uppercase tracking-widest border-b border-primary pb-1">Modify</Link>
             </div>
             <div className="inline-flex items-center gap-4 py-4 px-8 bg-secondary/30 rounded-2xl border border-secondary">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                   {cart.paymentMethod === 'Stripe' ? <FiCreditCard /> : <FiTruck />}
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Method</p>
                   <p className="text-gray-900 font-serif font-bold">{cart.paymentMethod === 'Stripe' ? 'Secure Online Payment' : 'Cash on Delivery'}</p>
                </div>
             </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-secondary transition-all hover:shadow-xl group">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
              <FiPackage className="text-primary" /> Selected Atelier Pieces
            </h2>
            {cart.cartItems.length === 0 ? (
              <Message>Your Kurti collection is empty.</Message>
            ) : (
              <ul className="divide-y divide-secondary">
                {cart.cartItems.map((item, index) => (
                  <li key={index} className="py-6 flex items-center gap-6 group/item">
                    <div className="h-28 w-24 overflow-hidden rounded-2xl shadow-md border border-secondary">
                       <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform group-hover/item:scale-110" />
                    </div>
                    <div className="flex-1">
                      <Link to={`/product/${item.product}`} className="text-lg font-serif font-bold text-gray-900 hover:text-primary transition-colors">
                        {item.name}
                      </Link>
                      <p className="text-gray-500 font-medium text-sm mt-1 italic">
                        {item.qty} Unit{item.qty > 1 ? 's' : ''} at ₹{item.price} each
                      </p>
                      <div className="flex justify-between items-end mt-2">
                         <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Quantity {item.qty}</span>
                         <span className="text-lg font-serif font-bold text-gray-900">₹{(item.qty * item.price).toFixed(2)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-8 sticky top-24">
            
            {/* Coupon Section */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-secondary shadow-lg">
               <h3 className="text-base font-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <FiTag className="rotate-90 text-primary" /> Redeem Promotion
               </h3>
               
               {cart.coupon ? (
                 <div className="bg-green-50 border border-green-100 p-5 rounded-2xl flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center">
                          <FiCheck size={14} />
                       </div>
                       <div>
                          <p className="text-xs font-bold text-green-700 tracking-widest uppercase">{cart.coupon.code}</p>
                          <p className="text-[10px] text-green-600 font-medium">{cart.coupon.discount}% Discount Applied</p>
                       </div>
                    </div>
                    <button onClick={() => dispatch(removeCoupon())} className="text-gray-400 hover:text-red-500 transition-colors">
                       <FiX size={18} />
                    </button>
                 </div>
               ) : (
                 <div className="space-y-4">
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="ENTER CODE" 
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="flex-1 bg-secondary/30 border-0 rounded-xl p-4 text-xs font-bold tracking-widest focus:ring-2 focus:ring-primary/20"
                      />
                      <button 
                        onClick={applyCouponHandler}
                        disabled={validatingCoupon || !couponCode}
                        className="bg-gray-900 text-white px-6 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-primary disabled:opacity-50"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest px-2">{couponError}</p>}
                 </div>
               )}
            </div>

            {/* Financial Summary */}
            <div className="bg-gray-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
              
              <h2 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
                Final Review
              </h2>
              
              <div className="space-y-5 text-sm mb-10 border-b border-white/10 pb-10">
                <div className="flex justify-between items-center opacity-70">
                  <span className="font-medium tracking-widest text-[10px] uppercase">Selection Subtotal</span>
                  <span className="font-serif font-bold">₹{cart.itemsPrice}</span>
                </div>
                <div className="flex justify-between items-center opacity-70">
                  <span className="font-medium tracking-widest text-[10px] uppercase">Artisanal Tax</span>
                  <span className="font-serif font-bold">₹{cart.taxPrice}</span>
                </div>
                <div className="flex justify-between items-center opacity-70">
                  <span className="font-medium tracking-widest text-[10px] uppercase">Global Logistics</span>
                  <span className="font-serif font-bold">₹{cart.shippingPrice}</span>
                </div>
                
                {cart.coupon && (
                  <div className="flex justify-between items-center text-primary-light">
                    <span className="font-medium tracking-widest text-[10px] uppercase">Promotional Credit</span>
                    <span className="font-serif font-bold">-₹{cart.discount}</span>
                  </div>
                )}
                
                <div className="flex justify-between items-center pt-5 mt-5 border-t border-white/10">
                  <span className="text-xl font-serif font-bold italic">Total</span>
                  <span className="text-3xl font-serif font-bold text-white">₹{cart.totalPrice}</span>
                </div>
              </div>

              {error && <div className="mb-6"><Message variant="danger">{error?.data?.message || 'Creation Error'}</Message></div>}

              <button
                type="button"
                className="w-full bg-white text-gray-900 hover:bg-primary transition-all duration-500 hover:text-white font-serif font-bold py-6 px-10 rounded-[2rem] shadow-xl text-xl tracking-[0.2em] transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-4"
                disabled={cart.cartItems.length === 0 || isLoading}
                onClick={placeOrderHandler}
              >
                {isLoading ? <Loader /> : <>PLACE REQUEST <FiArrowRight /></>}
              </button>
              
              <p className="text-center text-[10px] text-white/40 font-bold uppercase tracking-[0.3em] mt-8 flex items-center justify-center gap-2">
                 <FiCheck size={12} /> Authentic Kurti Craft Integrity
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderPage;

