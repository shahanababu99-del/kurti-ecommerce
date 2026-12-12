
import { Link, useParams } from 'react-router-dom';
import { useGetOrderDetailsQuery, usePayOrderMutation } from '../slices/ordersApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';

const OrderPage = () => {
  const { id: orderId } = useParams();
  const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId);

  // Simplified payment handler for demonstration purposes.
  // Real implementation would use Stripe CardElement and createPaymentIntent
  const [payOrder] = usePayOrderMutation();

  const handleSimulatedPayment = async () => {
    try {
      await payOrder({ orderId, details: { id: 'simulated_payment_id', status: 'COMPLETED', update_time: Date.now(), payer: { email_address: order.user.email } } });
      alert('Payment successful!');
    } catch {
      alert('Payment failed.');
    }
  };

  return isLoading ? (
    <div className="mt-20"><Loader /></div>
  ) : error ? (
    <div className="mt-20 max-w-7xl mx-auto px-4"><Message variant="danger">{error?.data?.message || 'Error occurred'}</Message></div>
  ) : (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Order ID: <span className="font-mono text-xl text-gray-400">#{order._id.substring(18)}</span></h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Shipping & Logistics</h2>
            <div className="p-5 bg-secondary/30 rounded-2xl border border-secondary mb-6">
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                <strong className="text-gray-900">Name:</strong> {order.user.name} <br />
                <strong className="text-gray-900">Email:</strong> {order.user.email} <br />
                <strong className="text-gray-900">Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}
              </p>
            </div>
            {order.isDelivered ? (
              <Message variant="success">Delivered on {order.deliveredAt.substring(0, 10)}</Message>
            ) : (
              <div className="bg-amber-50 border border-amber-100 text-amber-700 p-4 rounded-xl flex items-center gap-3 text-sm font-bold">
                 <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                 ATELIER SHIPMENT PENDING
              </div>
            )}
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Settlement Method</h2>
            <p className="text-gray-700 mb-6 font-medium">
              <strong>Method:</strong> <span className="uppercase tracking-widest text-xs font-bold text-primary">{order.paymentMethod}</span>
            </p>
            {order.isPaid ? (
              <Message variant="success">Paid on {order.paidAt.substring(0, 10)}</Message>
            ) : (
              <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl flex items-center gap-3 text-sm font-bold">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                 PAYMENT OUTSTANDING
              </div>
            )}
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white overflow-hidden">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Catalogue Items</h2>
            <ul className="divide-y divide-secondary">
              {order.orderItems.map((item, index) => (
                <li key={index} className="py-6 flex items-center group">
                  <img src={item.image} alt={item.name} className="h-24 w-20 object-cover rounded-2xl border border-secondary shadow-sm transition-transform group-hover:scale-105" />
                  <div className="ml-6 flex-1">
                    <Link to={`/product/${item.product}`} className="text-lg font-serif font-bold text-gray-900 hover:text-primary transition-colors">
                      {item.name}
                    </Link>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2 italic shadow-sm bg-secondary/50 w-fit px-2 py-0.5 rounded">
                      Hand-Selected Atelier Piece
                    </p>
                    <p className="text-primary font-bold mt-2">
                      {item.qty} x ₹{item.price} = <span className="font-serif">₹{(item.qty * item.price).toFixed(2)}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] border border-white shadow-xl sticky top-24">
            <h2 className="text-xl font-serif font-bold text-gray-900 border-b border-secondary pb-6 mb-6">Financial Summary</h2>
            <div className="space-y-4 mb-10">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Subtotal</span>
                <span className="font-serif font-bold text-gray-900">₹{order.itemsPrice || (order.totalPrice - (order.shippingPrice || 0) - (order.taxPrice || 0)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Logistics</span>
                <span className="font-serif font-bold text-gray-900">₹{order.shippingPrice}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Duty & Tax</span>
                <span className="font-serif font-bold text-gray-900">₹{order.taxPrice}</span>
              </div>
              <div className="flex justify-between border-t border-secondary pt-6">
                <span className="text-lg font-serif font-bold text-gray-900">Final Total</span>
                <span className="text-3xl font-serif font-bold text-primary">₹{order.totalPrice}</span>
              </div>
            </div>
            
            {!order.isPaid && order.paymentMethod === 'Stripe' && (
              <Link 
                to={`/payment/stripe/${order._id}`} 
                className="block text-center w-full bg-primary text-white font-bold py-5 rounded-2xl hover:bg-primary-dark shadow-2xl shadow-primary/30 transition-all uppercase tracking-widest text-xs"
              >
                Continue to Payment
              </Link>
            )}

            {!order.isPaid && order.paymentMethod === 'COD' && (
              <div className="p-6 bg-secondary/50 rounded-2xl border border-secondary text-center italic text-sm text-gray-600">
                Settlement will be completed at delivery.
              </div>
            )}
            
            {/* Keeping simulated for development testing convenience if needed, but styling it better or just removing for professional look */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;

