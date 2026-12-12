import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  return (
    <nav className="flex items-center justify-center w-full mb-8">
      <ol className="flex items-center w-full max-w-3xl space-x-2 text-sm font-medium text-center text-gray-500 sm:space-x-4">
        <li className={`flex items-center ${step1 ? 'text-pink-600' : ''}`}>
          {step1 ? (
            <Link to="/login" className="flex items-center mx-2 hover:text-pink-700">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-pink-600">1</span>
              Sign In
            </Link>
          ) : (
            <span className="flex items-center mx-2">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-gray-400">1</span>
              Sign In
            </span>
          )}
          <span className="hidden sm:inline-flex mx-2 text-gray-300">
            <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m7 9 4-4-4-4M1 9l4-4-4-4"/>
            </svg>
          </span>
        </li>

        <li className={`flex items-center ${step2 ? 'text-pink-600' : ''}`}>
          {step2 ? (
            <Link to="/shipping" className="flex items-center mx-2 hover:text-pink-700">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-pink-600">2</span>
              Shipping
            </Link>
          ) : (
            <span className="flex items-center mx-2">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-gray-400">2</span>
              Shipping
            </span>
          )}
          <span className="hidden sm:inline-flex mx-2 text-gray-300">
            <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m7 9 4-4-4-4M1 9l4-4-4-4"/>
            </svg>
          </span>
        </li>

        <li className={`flex items-center ${step3 ? 'text-pink-600' : ''}`}>
          {step3 ? (
            <Link to="/payment" className="flex items-center mx-2 hover:text-pink-700">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-pink-600">3</span>
              Payment
            </Link>
          ) : (
            <span className="flex items-center mx-2">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-gray-400">3</span>
              Payment
            </span>
          )}
          <span className="hidden sm:inline-flex mx-2 text-gray-300">
            <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m7 9 4-4-4-4M1 9l4-4-4-4"/>
            </svg>
          </span>
        </li>

        <li className={`flex items-center ${step4 ? 'text-pink-600' : ''}`}>
          {step4 ? (
            <Link to="/placeorder" className="flex items-center mx-2 hover:text-pink-700">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-pink-600">4</span>
              Place Order
            </Link>
          ) : (
            <span className="flex items-center mx-2">
              <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs border rounded-full border-gray-400">4</span>
              Place Order
            </span>
          )}
        </li>
      </ol>
    </nav>
  );
};

export default CheckoutSteps;
