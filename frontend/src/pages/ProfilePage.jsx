import { useSelector } from 'react-redux';
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { data: orders, isLoading, error } = useGetMyOrdersQuery();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="md:flex md:space-x-8">
        <div className="md:w-1/3">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 bg-pink-50 p-4 rounded-xl shadow-sm border border-pink-100">User Profile</h2>
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <div className="mt-1 p-3 bg-gray-50 rounded-md text-gray-900 border border-gray-200">{userInfo.name}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Format</label>
              <div className="mt-1 p-3 bg-gray-50 rounded-md text-gray-900 border border-gray-200">{userInfo.email}</div>
            </div>
          </div>
        </div>
        <div className="md:w-2/3 mt-8 md:mt-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 bg-pink-50 p-4 rounded-xl shadow-sm border border-pink-100">My Orders</h2>
          {isLoading ? (
            <Loader />
          ) : error ? (
            <Message variant="danger">{error?.data?.message || 'Error occurred'}</Message>
          ) : (
             <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paid</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Delivered</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {orders.map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order._id.substring(0, 10)}...</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.createdAt.substring(0, 10)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">₹{order.totalPrice}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {order.isPaid ? <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{order.paidAt.substring(0, 10)}</span> : <span className="text-red-600 font-medium">✖</span>}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {order.isDelivered ? <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{order.deliveredAt.substring(0, 10)}</span> : <span className="text-red-600 font-medium">✖</span>}
                        </td>
                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Link to={`/order/${order._id}`} className="text-pink-600 hover:text-pink-900 border border-pink-200 rounded px-3 py-1 bg-pink-50 hover:bg-pink-100 transition">Details</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
              </table>
              {orders.length === 0 && <div className="p-6 text-center text-gray-500">You have no orders yet.</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
