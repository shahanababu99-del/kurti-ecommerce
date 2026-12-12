import { FiMail, FiPhone, FiMapPin, FiClock } from 'react-icons/fi';
import { useGetSettingsQuery } from '../slices/settingsApiSlice';
import Loader from '../components/Loader';

const ContactPage = () => {
  const { data: settings, isLoading } = useGetSettingsQuery();

  if (isLoading) return <div className="mt-20"><Loader /></div>;

  const contactEmail = settings?.contactEmail || 'shahanababu99@gmail.com';
  const contactPhone = settings?.contactPhone || '+91 91234 56789';
  const contactAddress = settings?.contactAddress || 'Shanhana Boutique, Silk Avenue, Kochi, Kerala 682001';
  const contactHours = settings?.contactHours || 'Mon - Sat: 10:00 AM - 8:00 PM';

  return (
    <div className="bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        <header className="text-center mb-20">
          <p className="text-primary font-bold tracking-[0.3em] mb-4 text-xs uppercase">GET IN TOUCH</p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">Connect with <span className="italic text-primary">Kurti Craft</span></h1>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed italic">
            "We believe elegance is a conversation. Reach out to us for bespoke inquiries, support, or simply to share your Kurti Craft journey."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-primary/5 border border-white/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
              
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-10">Boutique Information</h2>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Our Atelier</h3>
                    <p className="text-gray-900 font-bold leading-relaxed font-serif whitespace-pre-line">
                       {contactAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <FiMail size={24} />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email Inquiry</h3>
                    <p className="text-gray-900 font-bold font-serif underline decoration-primary/30">{contactEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <FiPhone size={24} />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Personal Support</h3>
                    <p className="text-gray-900 font-bold font-serif">{contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <FiClock size={24} />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Business Hours</h3>
                    <p className="text-gray-900 font-bold font-serif">{contactHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Aesthetic Quote */}
            <div className="bg-primary p-10 rounded-[2.5rem] text-white flex flex-col justify-center items-center text-center shadow-xl shadow-primary/20">
               <div className="italic text-xl font-serif mb-4 leading-relaxed">"Style is a way to say who you are without having to speak."</div>
               <div className="w-10 h-0.5 bg-white/30 rounded-full"></div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-3">
             <div className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-xl shadow-primary/5 border border-white/50">
               <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Send an Inquiry</h2>
               <p className="text-gray-400 text-sm mb-12 italic">Our team typically responds within boutique hours.</p>
               
               <form className="space-y-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                      <input type="text" className="w-full bg-secondary border-0 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-serif" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                       <input type="email" className="w-full bg-secondary border-0 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-serif" placeholder="Your Email" />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Inquiry Type</label>
                    <select className="w-full bg-secondary border-0 rounded-2xl p-4 text-sm font-bold appearance-none">
                       <option>Product Inquiries</option>
                       <option>Order Support</option>
                       <option>Bespoke Requests</option>
                       <option>Other</option>
                    </select>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Your Message</label>
                    <textarea rows="5" className="w-full bg-secondary border-0 rounded-2xl p-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all italic leading-relaxed" placeholder="Tell us more about your request..."></textarea>
                 </div>

                 <button type="button" onClick={() => alert('Proposal Sent Successfully!')} className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/20 transition-all font-serif text-lg tracking-widest">
                   SEND INQUIRY &rarr;
                 </button>
               </form>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;

