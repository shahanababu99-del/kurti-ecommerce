import { Link } from 'react-router-dom';
import { useGetSettingsQuery } from '../slices/settingsApiSlice';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  const { data: settings } = useGetSettingsQuery();

  const contactEmail = settings?.contactEmail || 'shahanababu99@gmail.com';
  const contactPhone = settings?.contactPhone || '+91 91234 56789';
  const contactAddress = settings?.contactAddress || 'Shanhana Boutique, Silk Avenue, Kochi, Kerala 682001';

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="text-3xl font-bold tracking-tight text-primary">
            Kurti<span className="text-white italic">Craft</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed italic">
            "Experience the pinnacle of Kurti Craftsmanship. Ethically sourced, artfully designed, and tailored for global elegance."
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors"><FiInstagram size={18} /></a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors"><FiFacebook size={18} /></a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors"><FiTwitter size={18} /></a>
          </div>
        </div>
        
        {/* Contact Info */}
        <div>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8 font-sans">The Atelier</h3>
          <ul className="space-y-6 text-sm">
            <li className="flex items-start gap-4">
               <FiMapPin className="text-primary mt-1 shrink-0" />
               <span className="text-gray-300 leading-relaxed whitespace-pre-line">{contactAddress}</span>
            </li>
            <li className="flex items-center gap-4 text-gray-300">
               <FiPhone className="text-primary shrink-0" />
               <span>{contactPhone}</span>
            </li>
            <li className="flex items-center gap-4 text-gray-300 italic underline decoration-primary/30">
               <FiMail className="text-primary shrink-0" />
               <span>{contactEmail}</span>
            </li>
          </ul>
        </div>
        
        {/* Navigation */}
        <div>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8 font-sans">Navigation</h3>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-primary transition-colors">Atelier Home</Link></li>
            <li><Link to="/shop" className="hover:text-primary transition-colors">Boutique Collections</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Private Inquiries</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">Our Heritage</Link></li>
          </ul>
        </div>
        
        {/* Newsletter */}
        <div>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8 font-sans">Newsletter</h3>
          <p className="text-xs text-gray-500 mb-6 font-sans font-bold leading-relaxed">JOIN OUR CIRCLE FOR EXCLUSIVE LAUNCHES AND PRIVATE EVENTS.</p>
          <form className="relative">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-white/5 border-0 rounded-2xl p-4 pr-16 text-sm italic focus:ring-2 focus:ring-primary/20 transition-all outline-none"
            />
            <button className="absolute right-2 top-2 bg-primary text-white p-2 rounded-xl hover:bg-primary-dark transition-colors">
              <FiMail size={20} />
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-10 border-t border-white/5 text-center">
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Kurti Craft Atelier. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

