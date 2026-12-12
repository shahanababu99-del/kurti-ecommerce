import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useGetOrderDetailsQuery, usePayOrderMutation } from '../slices/ordersApiSlice';
import { useCreatePaymentIntentMutation } from '../slices/ordersApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { FiLock, FiCreditCard, FiCheckCircle } from 'react-icons/fi';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_placeholder');

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#1a1a1a',
      fontFamily: '"Inter", "Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      fontWeight: '500',
      '::placeholder': { color: '#aab7c4' },
    },
    invalid: { color: '#fa755a', iconColor: '#fa755a' },
  },
};

const CheckoutForm = ({ order, orderId }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [createPaymentIntent] = useCreatePaymentIntentMutation();
  const [payOrder] = usePayOrderMutation();

  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [error, setError] = useState(null);
  const [cardComplete, setCardComplete] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    try {
      // 1. Create PaymentIntent on our backend
      const { clientSecret } = await createPaymentIntent({
        amount: Math.round(order.totalPrice * 100), // paise
      }).unwrap();

      // 2. Confirm payment with Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: order.user?.name || 'Customer',
            email: order.user?.email || '',
          },
        },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else if (result.paymentIntent.status === 'succeeded') {
        // 3. Mark order as paid in our DB
        await payOrder({
          orderId,
          details: {
            id: result.paymentIntent.id,
            status: result.paymentIntent.status,
            update_time: new Date().toISOString(),
            payer: { email_address: order.user?.email || '' },
          },
        }).unwrap();

        setSucceeded(true);
        setProcessing(false);
        setTimeout(() => navigate(`/order/${orderId}`), 2000);
      }
    } catch (err) {
      setError(err?.data?.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  if (succeeded) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-100">
          <FiCheckCircle size={40} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-3">Payment Successful!</h2>
        <p className="text-gray-500 font-medium">Redirecting to your order...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Order Summary Mini */}
      <div className="bg-secondary/40 rounded-2xl p-6 mb-2">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Order Summary</h3>
        <div className="space-y-2 text-sm text-gray-600">
          {order.orderItems?.map((item, i) => (
            <div key={i} className="flex justify-between">
              <span className="font-medium text-gray-700 truncate mr-4">{item.name} × {item.qty}</span>
              <span className="font-bold text-gray-900">₹{(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-secondary pt-3 mt-3 flex justify-between text-base font-bold text-gray-900">
            <span>Total</span>
            <span className="text-primary">₹{order.totalPrice}</span>
          </div>
        </div>
      </div>

      {/* Card Input */}
      <div className="space-y-3">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <FiCreditCard className="text-primary" /> Card Details
        </label>
        <div className="border border-secondary rounded-2xl p-5 bg-white shadow-sm focus-within:border-primary transition-colors">
          <CardElement options={CARD_ELEMENT_OPTIONS} onChange={(e) => setCardComplete(e.complete)} />
        </div>
        <p className="text-[10px] text-gray-400 font-medium">
          Test card: <span className="font-bold font-mono text-gray-600">4242 4242 4242 4242</span> · Exp: any future date · CVC: any 3 digits
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 font-semibold rounded-2xl p-4 text-sm flex items-center gap-3">
          ⚠️ {error}
        </div>
      )}

      <button
        type="submit"
        disabled={processing || !stripe || !cardComplete}
        className="w-full py-5 bg-primary hover:bg-primary-dark text-white font-bold rounded-2xl shadow-2xl shadow-primary/30 transition-all text-sm tracking-widest uppercase flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {processing ? (
          <><Loader />&nbsp; Processing...</>
        ) : (
          <><FiLock size={16} /> Pay ₹{order.totalPrice} Securely</>
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-gray-400 text-xs font-medium">
        <FiLock size={12} />
        Secured by Stripe · 256-bit SSL Encryption
      </div>
    </form>
  );
};

const StripePaymentPage = () => {
  const { id: orderId } = useParams();
  const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId);

  if (isLoading) return <div className="mt-20 flex justify-center"><Loader /></div>;
  if (error) return <div className="mt-20 max-w-xl mx-auto px-4"><Message variant="danger">{error?.data?.message}</Message></div>;
  if (order?.isPaid) return (
    <div className="mt-20 max-w-xl mx-auto px-4">
      <Message variant="success">This order has already been paid.</Message>
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary py-16 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase mb-3">Kurti Craft Boutique</p>
          <h1 className="text-4xl font-serif font-bold text-gray-900">Secure Checkout</h1>
          <p className="text-gray-500 mt-2 font-medium italic">Complete your purchase safely</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-white p-10">
          <Elements stripe={stripePromise}>
            <CheckoutForm order={order} orderId={orderId} />
          </Elements>
        </div>

        {/* Accepted Cards */}
        <div className="mt-8 flex items-center justify-center gap-4 opacity-60">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-5 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-7 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/1200px-American_Express_logo_%282018%29.svg.png" alt="Amex" className="h-6 object-contain" />
        </div>
      </div>
    </div>
  );
};

export default StripePaymentPage;
