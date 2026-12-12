import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX } from 'react-icons/fi';
import { useState, useEffect } from 'react';

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex-shrink-0">
          <Link to="/" className="text-3xl font-serif font-bold tracking-tight text-primary">
            Kurti<span className="text-gray-900 italic">Craft</span>
          </Link>
        </div>

        {/* Desktop Nav - Centered */}
        <nav className="hidden md:flex items-center space-x-10">
          <Link to="/" className="text-gray-700 hover:text-primary px-1 py-2 text-sm font-medium tracking-wide transition-colors duration-200">HOME</Link>
          <div className="relative group">
            <Link to="/shop" className="text-gray-700 hover:text-primary px-1 py-2 text-sm font-medium tracking-wide transition-colors duration-200 uppercase">SHOP</Link>
            <div className="absolute left-1/2 -translate-x-1/2 w-48 mt-2 bg-white rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-secondary">
              <Link to="/shop?category=Short Kurti" className="block px-4 py-2 text-sm text-gray-700 hover:bg-secondary-light hover:text-primary transition-colors italic font-serif">Short Kurtis</Link>
              <Link to="/shop?category=Long Kurti" className="block px-4 py-2 text-sm text-gray-700 hover:bg-secondary-light hover:text-primary transition-colors italic font-serif">Long Kurtis</Link>
              <Link to="/shop?category=Sleeveless Kurti" className="block px-4 py-2 text-sm text-gray-700 hover:bg-secondary-light hover:text-primary transition-colors italic font-serif">Sleeveless</Link>
            </div>
          </div>
          <Link to="/contact" className="text-gray-700 hover:text-primary px-1 py-2 text-sm font-medium tracking-wide transition-colors duration-200 uppercase">CONTACT</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-5">
          <button className="text-gray-600 hover:text-primary transition-colors duration-200 hidden sm:block">
            <FiSearch size={20} />
          </button>
          
          <Link to="/cart" className="relative text-gray-600 hover:text-primary transition-colors duration-200 group">
            <FiShoppingCart size={20} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                {cartItems.reduce((a, c) => a + c.qty, 0)}
              </span>
            )}
          </Link>

          {userInfo ? (
            <div className="relative group">
              <button className="flex items-center text-gray-600 hover:text-primary focus:outline-none transition-colors duration-200">
                <FiUser size={20} />
                <span className="ml-1.5 text-sm font-medium hidden sm:block">{userInfo.name}</span>
              </button>
              <div className="absolute right-0 w-56 mt-2 bg-white rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-secondary overflow-hidden">
                <div className="px-4 py-2 border-b border-secondary">
                   <p className="text-xs text-gray-400">Account</p>
                   <p className="text-sm font-bold truncate">{userInfo.name}</p>
                </div>
                <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-secondary-light hover:text-primary transition-colors">My Profile</Link>
                {userInfo.isAdmin || userInfo.email === 'shahanababu99@gmail.com' ? (
                  <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-secondary-light hover:text-primary transition-colors">Admin Dashboard</Link>
                ) : null}
                <div className="border-t border-secondary mt-1">
                  <button onClick={logoutHandler} className="block w-full text-left px-4 py-2 text-sm text-primary hover:bg-secondary-light font-medium transition-colors">Logout</button>
                </div>
              </div>
            </div>
          ) : (
            <Link to="/login" className="text-gray-600 hover:text-primary flex items-center transition-colors duration-200">
               <FiUser size={20} />
               <span className="ml-1.5 text-sm font-medium hidden sm:block">SIGN IN</span>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-600 hover:text-primary transition-colors duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Nav Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden pt-20 px-6`}>
        <div className="flex flex-col space-y-6">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif italic text-gray-800 border-b border-secondary pb-4">Home</Link>
          <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif italic text-gray-800 border-b border-secondary pb-4">Shop Now</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif italic text-gray-800 border-b border-secondary pb-4">Contact US</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
