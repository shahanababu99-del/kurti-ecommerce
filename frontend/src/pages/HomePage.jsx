import { Link } from 'react-router-dom';
import Product from '../components/Product';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import { useGetSettingsQuery } from '../slices/settingsApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { FiArrowRight, FiCheckCircle, FiShield, FiTruck } from 'react-icons/fi';

const HomePage = () => {
  const { data: products, isLoading, error } = useGetProductsQuery({});
  const { data: settings } = useGetSettingsQuery();

  const heroImage = settings?.heroImage || '/images/hero_banner_kurti.png';
  const heroTitle = settings?.heroTitle || 'Modern';
  const heroSubtitle = settings?.heroSubtitle || 'Heritage';
  const heroBadgeLabel = settings?.heroBadgeLabel || 'Pure Cotton';
  const heroBadgeValue = settings?.heroBadgeValue || '100% Organic';
  const heroDescription = settings?.heroDescription || 'Experience the pinnacle of Kurti Craftsmanship. Ethically sourced, artfully designed, and tailored for global elegance.';

  const featuredProducts = products?.filter(p => p.isFeatured).slice(0, 4);
  const newArrivals = products?.filter(p => p.isNewArrival).slice(0, 4);

  return (
    <div className="bg-secondary-light min-h-screen">
      {/* Hero Boutique Banner */}
      <section className="relative bg-secondary pt-16 pb-24 overflow-hidden border-b border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 text-center md:text-left">
            <p className="text-primary font-bold tracking-[0.3em] mb-4 text-[10px] uppercase">Official Atelier Collection</p>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-gray-900 leading-[1.0] mb-6">
              {heroTitle} <br />
              <span className="italic text-primary">{heroSubtitle}</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed font-serif italic">
              {heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Link to="/shop" className="group bg-primary hover:bg-primary-dark text-white font-bold py-5 px-12 rounded-2xl shadow-2xl transition-all duration-500 hover:scale-105 flex items-center tracking-widest text-xs">
                EXPLORE ATELIER
                <FiArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 relative">
             <div className="relative z-10 p-4 bg-white/50 backdrop-blur-sm rounded-[3rem] border border-white">
                <img 
                  src={heroImage}
                  alt="Elegant Kurti Craft" 
                  className="rounded-[2.5rem] shadow-2xl mx-auto object-cover h-[550px] w-full" 
                />
             </div>
             {/* Micro-Interaction Badge */}
             <div className="absolute top-10 right-0 md:-right-10 bg-white p-6 rounded-[2rem] shadow-2xl z-20 border border-secondary border-b-primary border-b-4 animate-bounce duration-[3000ms]">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{heroBadgeLabel}</p>
                <p className="text-xl font-serif font-bold text-primary">{heroBadgeValue}</p>
             </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 mt-[-40px] relative z-20">
         <div className="bg-white grid grid-cols-1 md:grid-cols-3 gap-0 border border-secondary rounded-[2rem] shadow-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-secondary">
            <div className="p-8 flex items-center gap-6 group hover:bg-secondary/20 transition-colors">
               <FiTruck size={32} className="text-primary" />
               <div>
                  <h4 className="font-serif font-bold text-gray-900">Swift Delivery</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Global Shipping Ready</p>
               </div>
            </div>
            <div className="p-8 flex items-center gap-6 group hover:bg-secondary/20 transition-colors">
               <FiShield size={32} className="text-primary" />
               <div>
                  <h4 className="font-serif font-bold text-gray-900">Luxury Quality</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Premium Fabric Sourcing</p>
               </div>
            </div>
            <div className="p-8 flex items-center gap-6 group hover:bg-secondary/20 transition-colors">
               <FiCheckCircle size={32} className="text-primary" />
               <div>
                  <h4 className="font-serif font-bold text-gray-900">Secure Payments</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Encryption Guaranteed</p>
               </div>
            </div>
         </div>
      </div>

      {/* Categories Gallery */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase mb-4">Curated Style</p>
          <h2 className="text-5xl font-serif font-bold text-gray-900">Shop by Occasion</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full mt-6 opacity-30"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'Short Kurti', query: 'Short Kurti', image: 'https://images.unsplash.com/photo-1589465885857-44edb59bbff2?auto=format&fit=crop&w=800&q=80', desc: 'Modern & Chic' },
            { name: 'Long Kurti', query: 'Long Kurti', image: 'https://images.unsplash.com/photo-1617265851724-42fbc9fb59f8?auto=format&fit=crop&w=800&q=80', desc: 'Graceful Heritage' },
            { name: 'Sleeveless Kurti', query: 'Sleeveless Kurti', image: 'https://images.unsplash.com/photo-1589465885857-44edb59bbff2?auto=format&fit=crop&w=800&q=80', desc: 'Summer Comfort' }
          ].map((cat) => (
            <Link to={`/shop?category=${cat.query}`} key={cat.name} className="group relative overflow-hidden rounded-[2.5rem] h-[550px] shadow-2xl transition-all hover:-translate-y-2 duration-500">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition duration-[2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent flex flex-col justify-end p-12">
                <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">{cat.desc}</p>
                <h3 className="text-white text-4xl font-serif font-bold mb-6">{cat.name}</h3>
                <span className="text-white/60 text-[10px] font-bold tracking-[.3em] uppercase flex items-center gap-3">
                  SHOP COLLECTION <FiArrowRight className="text-primary" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {(featuredProducts?.length > 0) && (
        <section className="py-28 bg-white/50 backdrop-blur-3xl border-y border-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center sm:text-left">
               <div>
                  <p className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase mb-4">Designer Choice</p>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Featured Atelier Items</h2>
               </div>
               <Link to="/shop" className="text-gray-900 hover:text-primary font-bold text-xs tracking-[.4em] transition-all uppercase border-b-2 border-primary pb-2 flex items-center gap-2 group">
                  EXPLORE ALL <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
               </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
              {featuredProducts.map((product) => (
                <Product product={product} key={product._id} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals Live Content */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
             <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">New Arrivals</h2>
             <p className="text-gray-500 font-serif italic text-lg">The latest artisanal creations, freshly added to our boutique database.</p>
          </div>
          
          {isLoading ? (
            <div className="p-20"><Loader /></div>
          ) : error ? (
            <Message variant="danger">{error?.data?.message || error.error}</Message>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
              {newArrivals?.map((product) => (
                <Product product={product} key={product._id} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact & Social Section */}
      <section className="bg-secondary/50 py-24 border-t border-white">
          <div className="max-w-4xl mx-auto text-center px-4">
             <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6 italic">Stay Connected with Kurti Craft</h2>
             <p className="text-gray-600 mb-12 text-lg">Join our inner circle for exclusive atelier launches and private sales events.</p>
             <Link to="/contact" className="inline-block bg-white text-gray-900 font-bold py-5 px-16 rounded-2xl shadow-xl hover:bg-primary hover:text-white transition-all transform hover:scale-105 border border-secondary text-xs tracking-[.3em]">
                OPEN INQUIRY
             </Link>
          </div>
      </section>
    </div>
  );
};

export default HomePage;
