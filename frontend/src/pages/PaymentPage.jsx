import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePaymentMethod } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import { FiCreditCard, FiTruck, FiArrowRight } from 'react-icons/fi';

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState('Stripe');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CheckoutSteps step1 step2 step3 />
      
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-white relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
        
        <div className="text-center mb-10">
           <p className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase mb-3">Check-out Stage 03</p>
           <h1 className="text-4xl font-serif font-bold text-gray-900">Select Payment</h1>
           <p className="text-gray-500 mt-2 font-medium italic">Choose your preferred settlement method.</p>
        </div>

        <form onSubmit={submitHandler} className="space-y-6">
          <div className="grid gap-6">
             {/* Stripe Card Option */}
             <label className={`relative flex items-center p-6 rounded-3xl border-2 transition-all cursor-pointer hover:shadow-lg ${paymentMethod === 'Stripe' ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' : 'border-secondary bg-secondary/20 hover:border-primary/30'}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Stripe"
                  checked={paymentMethod === 'Stripe'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="hidden"
                />
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-6 transition-colors ${paymentMethod === 'Stripe' ? 'bg-primary text-white' : 'bg-white text-gray-400'}`}>
                   <FiCreditCard size={24} />
                </div>
                <div className="flex-1">
                   <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-gray-900 text-lg">Secure Card Payment</span>
                      {paymentMethod === 'Stripe' && <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"><div className="w-2 h-2 bg-white rounded-full"></div></div>}
                   </div>
                   <p className="text-xs text-gray-500 font-medium mt-1">Visa, Mastercard, Amex via Stripe</p>
                </div>
             </label>

             {/* COD Option */}
             <label className={`relative flex items-center p-6 rounded-3xl border-2 transition-all cursor-pointer hover:shadow-lg ${paymentMethod === 'COD' ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' : 'border-secondary bg-secondary/20 hover:border-primary/30'}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="hidden"
                />
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-6 transition-colors ${paymentMethod === 'COD' ? 'bg-primary text-white' : 'bg-white text-gray-400'}`}>
                   <FiTruck size={24} />
                </div>
                <div className="flex-1">
                   <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-gray-900 text-lg">Cash on Delivery (COD)</span>
                      {paymentMethod === 'COD' && <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"><div className="w-2 h-2 bg-white rounded-full"></div></div>}
                   </div>
                   <p className="text-xs text-gray-500 font-medium mt-1">Pay with cash when your Kurti arrives</p>
                </div>
             </label>
          </div>

          <div className="pt-6">
             <button 
               type="submit" 
               className="w-full py-6 bg-primary hover:bg-primary-dark text-white font-serif font-bold rounded-3xl shadow-2xl shadow-primary/30 transition-all text-xl tracking-widest uppercase flex items-center justify-center gap-3"
             >
                Continue to Review <FiArrowRight />
             </button>
             <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-6">Secure Transaction Guaranteed</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
