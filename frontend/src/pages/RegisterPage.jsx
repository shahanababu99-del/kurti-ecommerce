import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useRegisterMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { FiUser, FiMail, FiLock, FiArrowRight } from 'react-icons/fi';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [register, { isLoading, error }] = useRegisterMutation();
  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      const res = await register({ name, email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate(redirect);
    } catch {
      // Error is handled by UI
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/50 py-20 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-md w-full space-y-10 bg-white p-12 rounded-[3rem] shadow-2xl border border-white relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        
        <div className="text-center">
          <p className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase mb-4 font-sans">Artisan Enrollment</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Join the Atelier</h2>
          <p className="text-gray-400 italic text-sm font-medium">Create your credentials for Kurti Craft.</p>
        </div>

        {error && <Message variant="danger">{error?.data?.message || 'Registration Unsuccessful'}</Message>}
        
        <form className="space-y-6" onSubmit={submitHandler}>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans ml-4">Full Legal Name</label>
              <div className="relative">
                 <FiUser className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" />
                 <input
                   type="text"
                   required
                   className="w-full bg-secondary/30 border-0 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                   placeholder="e.g. Aditi Sharma"
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                 />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans ml-4">Atelier Email</label>
              <div className="relative">
                 <FiMail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" />
                 <input
                   type="email"
                   required
                   className="w-full bg-secondary/30 border-0 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                   placeholder=" couture@kurticraft.in"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                 />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans ml-4">Access Keyword</label>
              <div className="relative">
                 <FiLock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" />
                 <input
                   type="password"
                   required
                   className="w-full bg-secondary/30 border-0 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                   placeholder="••••••••"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                 />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans ml-4">Confirm Keyword</label>
              <div className="relative">
                 <FiLock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 opacity-50" />
                 <input
                   type="password"
                   required
                   className="w-full bg-secondary/30 border-0 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                   placeholder="••••••••"
                   value={confirmPassword}
                   onChange={(e) => setConfirmPassword(e.target.value)}
                 />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gray-900 hover:bg-primary text-white font-bold py-6 px-4 rounded-2xl shadow-xl transition-all duration-500 transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-3 tracking-[0.2em] text-xs font-sans uppercase"
            >
              {isLoading ? <Loader /> : <>CREATE ATELIER ACCOUNT <FiArrowRight /></>}
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-xs font-bold text-gray-400 hover:text-primary transition-colors tracking-widest uppercase font-sans border-b border-gray-100 hover:border-primary pb-1">
             Already an Artisan? Entry
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

