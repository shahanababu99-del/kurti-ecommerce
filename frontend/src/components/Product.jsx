import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 border border-transparent hover:border-secondary-dark">
      <Link to={`/product/${product._id}`} className="block relative overflow-hidden aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        
        {product.isNewArrival && (
          <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest shadow-lg">
            NEW ARRIVAL
          </span>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
           <button className="w-full bg-white/90 backdrop-blur-sm text-gray-900 font-bold py-3 rounded-2xl shadow-lg hover:bg-primary hover:text-white transition-all transform active:scale-95 text-xs tracking-widest">
              QUICK VIEW
           </button>
        </div>
      </Link>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <p className="text-[10px] font-bold text-primary tracking-[0.2em] mb-1 uppercase">{product.category}</p>
            <Link to={`/product/${product._id}`}>
              <h2 className="text-lg font-serif font-bold text-gray-900 hover:text-primary transition-colors leading-tight mb-2">
                {product.name}
              </h2>
            </Link>
            
            {/* Sizes */}
            <div className="flex gap-1.5 mt-2">
              {product.sizes?.map(size => (
                <span key={size} className="text-[8px] font-bold text-gray-400 border border-secondary px-1.5 py-0.5 rounded-sm">
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-serif font-bold text-gray-900">₹{product.price}</p>
            {product.oldPrice > 0 && (
              <p className="text-sm font-serif text-gray-400 line-through">₹{product.oldPrice}</p>
            )}
            <p className={`text-[8px] font-bold mt-2 uppercase tracking-widest ${product.countInStock > 0 ? 'text-green-500' : 'text-red-500'}`}>
               {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
