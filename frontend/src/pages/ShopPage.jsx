import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { useSearchParams } from 'react-router-dom';

const ShopPage = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const keyword = searchParams.get('keyword') || '';
  
  const { data: products, isLoading, error } = useGetProductsQuery({ category, keyword });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Our Collection</h1>
        {category && <span className="bg-pink-100 text-pink-800 px-4 py-2 rounded-full font-medium inline-block mt-4 md:mt-0">Filter: {category}</span>}
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error?.data?.message || error.error}</Message>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Product product={product} key={product._id} />
            ))}
          </div>
          {products.length === 0 && <Message variant="warning">No products found matching your criteria.</Message>}
        </>
      )}
    </div>
  );
};

export default ShopPage;
