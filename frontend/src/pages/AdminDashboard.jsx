import { useState } from 'react';
import { 
  useGetProductsQuery, 
  useCreateProductMutation, 
  useDeleteProductMutation, 
  useUpdateProductMutation,
  useUploadProductImageMutation
} from '../slices/productsApiSlice';
import { useGetOrdersQuery, useDeliverOrderMutation } from '../slices/ordersApiSlice';
import { useGetCouponsQuery, useCreateCouponMutation, useDeleteCouponMutation } from '../slices/couponsApiSlice';
import { useGetSettingsQuery, useUpdateSettingMutation } from '../slices/settingsApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { FiEdit2, FiTrash2, FiPlus, FiArrowRight, FiCheckCircle, FiPackage, FiShoppingCart, FiTrendingUp, FiUpload, FiTag, FiBarChart2, FiCalendar, FiStar, FiSettings, FiImage } from 'react-icons/fi';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingProduct, setEditingProduct] = useState(null);
  
  // States for Edit Form
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState('');
  const [oldPrice, setOldPrice] = useState(0);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(false);

  // States for Coupon Form
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [expiryDate, setExpiryDate] = useState('');

  // States for Site Settings
  const [sHeroTitle, setSHeroTitle] = useState('');
  const [sHeroSubtitle, setSHeroSubtitle] = useState('');
  const [sHeroDescription, setSHeroDescription] = useState('');
  const [sHeroImage, setSHeroImage] = useState('');
  const [sHeroBadgeLabel, setSHeroBadgeLabel] = useState('');
  const [sHeroBadgeValue, setSHeroBadgeValue] = useState('');
  const [sContactEmail, setSContactEmail] = useState('');
  const [sContactPhone, setSContactPhone] = useState('');
  const [sContactAddress, setSContactAddress] = useState('');
  const [sContactHours, setSContactHours] = useState('');
  const [settingsSaved, setSettingsSaved] = useState(false);
  
  const { data: products, isLoading: loadingProducts, refetch: refetchProducts } = useGetProductsQuery({});
  const { data: orders, isLoading: loadingOrders, refetch: refetchOrders } = useGetOrdersQuery();
  const { data: coupons, isLoading: loadingCoupons, refetch: refetchCoupons } = useGetCouponsQuery();
  const { data: siteSettings, refetch: refetchSettings } = useGetSettingsQuery();
  const [updateSetting, { isLoading: loadingSettings }] = useUpdateSettingMutation();
  
  const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation();
  const [uploadProductImage, { isLoading: loadingUpload }] = useUploadProductImageMutation();
  const [deliverOrder] = useDeliverOrderMutation();

  const [createCoupon] = useCreateCouponMutation();
  const [deleteCoupon] = useDeleteCouponMutation();

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price);
    setOldPrice(product.oldPrice || 0);
    setImage(product.image);
    setCategory(product.category);
    setCountInStock(product.countInStock);
    setDescription(product.description || '');
    setSizes(product.sizes ? product.sizes.join(', ') : 'S, M, L, XL');
    setIsFeatured(product.isFeatured || false);
    setIsNewArrival(product.isNewArrival || false);
    setActiveTab('edit');
  };

  const uploadFileHandler = async (e) => {
    if (!e.target.files[0]) return;
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    try {
      const res = await uploadProductImage(formData).unwrap();
      setImage(res.imageUrl);
      alert('Image uploaded successfully');
    } catch (err) {
      alert(err?.data?.message || err.error);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateProduct({
        productId: editingProduct._id,
        name,
        price,
        oldPrice,
        image,
        category,
        countInStock,
        description,
        sizes: sizes.split(',').map(s => s.trim()),
        isFeatured,
        isNewArrival,
        caption: name,
      }).unwrap();
      alert('Boutique Updated Successfully! ✨');
      setEditingProduct(null);
      setActiveTab('products');
      refetchProducts();
    } catch (error) {
      alert(error?.data?.message || error.error);
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      await createCoupon({ code: couponCode, discount, expiryDate }).unwrap();
      alert('Coupon created successfully');
      setCouponCode('');
      setDiscount(0);
      setExpiryDate('');
      refetchCoupons();
    } catch (error) {
      alert(error?.data?.message || error.error);
    }
  };

  const handleCreateProduct = async () => {
    if (window.confirm('Create a new product template?')) {
      try {
        await createProduct().unwrap();
        refetchProducts();
        alert('Product template created. Find it in the list to edit details.');
      } catch {
        alert('Failed to create product');
      }
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Delete this product permanently?')) {
      try {
        await deleteProduct(id).unwrap();
        refetchProducts();
        alert('Product deleted');
      } catch {
        alert('Failed to delete product');
      }
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (window.confirm('Delete this coupon?')) {
      try {
        await deleteCoupon(id).unwrap();
        refetchCoupons();
        alert('Coupon deleted');
      } catch {
        alert('Failed to delete coupon');
      }
    }
  };

  const handleDeliver = async (id) => {
    try {
      await deliverOrder(id).unwrap();
      refetchOrders();
      alert('Order marked as delivered');
    } catch {
      alert('Failed to deliver order');
    }
  };

  const totalRevenue = orders?.reduce((acc, order) => acc + (order.isPaid ? order.totalPrice : 0), 0) || 0;
  const pendingOrders = orders?.filter(order => !order.isDelivered).length || 0;
  
  // Simple sales stats logic
  const today = new Date().toISOString().substring(0, 10);
  const todayRevenue = orders?.filter(o => o.isPaid && o.createdAt.substring(0, 10) === today)
    .reduce((acc, o) => acc + o.totalPrice, 0) || 0;

  return (
    <div className="bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Management Studio</h1>
            <p className="text-gray-500 font-medium italic">Empowering the journey of Kurti Craft elegance.</p>
          </div>
          <div className="flex gap-3">
             <button 
               onClick={handleCreateProduct} 
               disabled={loadingCreate}
               className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition-all flex items-center gap-2"
             >
               <FiPlus /> New Product
             </button>
          </div>
        </header>

        {/* Dashboard View */}
        <div className="flex bg-white/50 backdrop-blur-md p-1.5 rounded-2xl shadow-sm border border-white mb-10 w-fit overflow-x-auto no-scrollbar">
          <button 
            className={`py-2.5 px-6 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${activeTab === 'dashboard' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-primary'} flex items-center gap-2`} 
            onClick={() => setActiveTab('dashboard')}
          >
            <FiTrendingUp /> Overview
          </button>
          <button 
            className={`py-2.5 px-6 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${activeTab === 'products' || activeTab === 'edit' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-primary'} flex items-center gap-2`} 
            onClick={() => setActiveTab('products')}
          >
            <FiPackage /> Products
          </button>
          <button 
            className={`py-2.5 px-6 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${activeTab === 'orders' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-primary'} flex items-center gap-2`} 
            onClick={() => setActiveTab('orders')}
          >
            <FiShoppingCart /> Orders
          </button>
          <button 
            className={`py-2.5 px-6 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${activeTab === 'coupons' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-primary'} flex items-center gap-2`} 
            onClick={() => setActiveTab('coupons')}
          >
            <FiTag /> Promotions
          </button>
          <button 
            className={`py-2.5 px-6 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${activeTab === 'settings' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-primary'} flex items-center gap-2`} 
            onClick={() => {
              setActiveTab('settings');
              setSHeroTitle(siteSettings?.heroTitle || 'Modern');
              setSHeroSubtitle(siteSettings?.heroSubtitle || 'Heritage');
              setSHeroDescription(siteSettings?.heroDescription || '');
              setSHeroImage(siteSettings?.heroImage || '');
              setSHeroBadgeLabel(siteSettings?.heroBadgeLabel || 'Pure Cotton');
              setSHeroBadgeValue(siteSettings?.heroBadgeValue || '100% Organic');
              setSContactEmail(siteSettings?.contactEmail || 'shahanababu99@gmail.com');
              setSContactPhone(siteSettings?.contactPhone || '+91 91234 56789');
              setSContactAddress(siteSettings?.contactAddress || 'Shanhana Boutique, Silk Avenue, Kochi, Kerala 682001');
              setSContactHours(siteSettings?.contactHours || 'Mon - Sat: 10:00 AM - 8:00 PM');
            }}
          >
            <FiSettings /> Site Settings
          </button>
        </div>


        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white transition-all hover:shadow-xl group">
                 <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 border border-green-100 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <FiTrendingUp size={24} />
                 </div>
                 <h3 className="text-gray-400 font-bold tracking-widest text-[10px] uppercase mb-2">Total Revenue</h3>
                 <p className="text-3xl font-serif font-bold text-gray-900">₹{totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white transition-all hover:shadow-xl group">
                 <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <FiCalendar size={24} />
                 </div>
                 <h3 className="text-gray-400 font-bold tracking-widest text-[10px] uppercase mb-2">Today's Sales</h3>
                 <p className="text-3xl font-serif font-bold text-primary">₹{todayRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white transition-all hover:shadow-xl group">
                 <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 border border-primary/10 group-hover:bg-primary group-hover:text-white transition-colors">
                    <FiPackage size={24} />
                 </div>
                 <h3 className="text-gray-400 font-bold tracking-widest text-[10px] uppercase mb-2">Inventory</h3>
                 <p className="text-3xl font-serif font-bold text-gray-900">{products?.length || 0} items</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-white transition-all hover:shadow-xl group">
                 <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 border border-amber-100 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <FiCheckCircle size={24} />
                 </div>
                 <h3 className="text-gray-400 font-bold tracking-widest text-[10px] uppercase mb-2">Open Orders</h3>
                 <p className="text-3xl font-serif font-bold text-gray-900">{pendingOrders}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-white">
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <FiBarChart2 className="text-primary" /> Recent Sales
                  </h3>
                  <div className="space-y-4">
                     {orders?.slice(0, 5).map(o => (
                       <div key={o._id} className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xs font-bold text-primary shadow-sm">
                                {o.user?.name.charAt(0)}
                             </div>
                             <div>
                                <p className="text-sm font-bold text-gray-900">{o.user?.name}</p>
                                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{o.createdAt.substring(0, 10)}</p>
                             </div>
                          </div>
                          <p className="text-sm font-serif font-bold text-gray-900">₹{o.totalPrice}</p>
                       </div>
                     ))}
                  </div>
               </div>
               
               <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10 relative overflow-hidden group">
                  <div className="relative z-10">
                    <h3 className="text-xl font-serif font-bold text-primary mb-2">Designer Tips</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 italic">
                      "A brand's strength lies in its consistency. Ensure all product images share the same soft lighting and elegant backdrop to maintain the Kurti Craft aesthetic."
                    </p>
                    <button className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all" onClick={() => setActiveTab('products')}>
                       Optimize Catalog <FiArrowRight />
                    </button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 opacity-5 transition-transform group-hover:scale-110">
                     <FiTrendingUp size={200} />
                  </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-[2rem] shadow-sm border border-white overflow-hidden">
            <div className="p-8 border-b border-secondary flex justify-between items-center bg-white/50">
               <h2 className="text-2xl font-serif font-bold text-gray-900">Product Inventory</h2>
               <span className="text-sm font-medium text-gray-400">{products?.length || 0} Products Found</span>
            </div>
            {loadingProducts ? <div className="p-20"><Loader /></div> : (
              <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                      <tr className="bg-secondary/50 text-left">
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Image</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Name</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Price</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                      {products?.map((product) => (
                        <tr key={product._id} className="hover:bg-secondary/20 transition-colors group">
                          <td className="px-8 py-5">
                             <img src={product.image} className="w-12 h-12 object-cover rounded-xl border border-secondary group-hover:scale-110 transition-transform shadow-sm" />
                          </td>
                          <td className="px-8 py-5">
                             <span className="text-sm font-bold text-gray-900">{product.name}</span>
                          </td>
                          <td className="px-8 py-5 text-right font-serif font-bold text-primary">
                             ₹{product.price.toLocaleString()}
                          </td>
                          <td className="px-8 py-5">
                             <span className="text-xs font-bold text-gray-400 italic font-serif">{product.category}</span>
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex justify-center gap-3">
                              <button onClick={() => handleEditClick(product)} className="w-9 h-9 bg-primary/5 text-primary rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                                <FiEdit2 size={16} />
                              </button>
                              <button onClick={() => handleDeleteProduct(product._id)} className="w-9 h-9 bg-red-50 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm">
                                <FiTrash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Coupons View */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-white h-fit">
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-6">Create Coupon</h3>
                <form onSubmit={handleCreateCoupon} className="space-y-6">
                   <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Code (e.g. EID2026)</label>
                      <input 
                        type="text" 
                        value={couponCode} 
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="w-full bg-secondary/30 border-0 rounded-2xl p-4 text-sm font-bold"
                        required
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Discount (%)</label>
                      <input 
                        type="number" 
                        value={discount} 
                        onChange={(e) => setDiscount(e.target.value)}
                        className="w-full bg-secondary/30 border-0 rounded-2xl p-4 text-sm font-bold"
                        required
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expires On</label>
                      <input 
                        type="date" 
                        value={expiryDate} 
                        onChange={(e) => setExpiryDate(e.target.value)}
                        className="w-full bg-secondary/30 border-0 rounded-2xl p-4 text-sm font-bold"
                        required
                      />
                   </div>
                   <button 
                     type="submit" 
                     className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
                   >
                     Create Promotion
                   </button>
                </form>
             </div>

             <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-white overflow-hidden">
                <div className="p-8 border-b border-secondary">
                   <h3 className="text-xl font-serif font-bold text-gray-900">Active Coupons</h3>
                </div>
                {loadingCoupons ? <Loader /> : (
                  <table className="w-full">
                     <thead>
                        <tr className="bg-secondary/50 text-left">
                           <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Code</th>
                           <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Discount</th>
                           <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expiry</th>
                           <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-secondary">
                        {coupons?.map(c => (
                          <tr key={c._id} className="group">
                             <td className="px-8 py-5">
                                <span className="bg-primary/5 text-primary text-sm font-bold px-3 py-1 rounded-lg border border-primary/10 tracking-widest">
                                   {c.code}
                                </span>
                             </td>
                             <td className="px-8 py-5 font-bold text-gray-900">{c.discount}% Off</td>
                             <td className="px-8 py-5 text-sm text-gray-400">{c.expiryDate.substring(0, 10)}</td>
                             <td className="px-8 py-5 text-center">
                                <button onClick={() => handleDeleteCoupon(c._id)} className="text-red-400 hover:text-red-600"><FiTrash2 /></button>
                             </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
                )}
             </div>
          </div>
        )}

        {/* Edit Product Modal View */}
        {activeTab === 'edit' && editingProduct && (
          <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl border border-secondary overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-500 mb-20">
             <div className="p-10 border-b border-secondary flex justify-between items-center bg-secondary/30">
                <div>
                   <h2 className="text-3xl font-serif font-bold text-gray-900">Refine Product</h2>
                   <p className="text-sm text-gray-500 mt-1">Refinery ID: {editingProduct._id}</p>
                </div>
                <button onClick={() => setActiveTab('products')} className="text-gray-400 hover:text-primary transition-colors">
                   Back to Inventory &rarr;
                </button>
             </div>
             
             <form onSubmit={submitHandler} className="p-10 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product Name</label>
                      <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-serif"
                        required
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-[#FF4D8D]">Sale Price (₹)</label>
                        <input 
                          type="number" 
                          value={price} 
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-lg font-serif font-bold focus:ring-2 focus:ring-primary/20 transition-all text-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-gray-400">Old Price (MRP)</label>
                        <input 
                          type="number" 
                          value={oldPrice} 
                          onChange={(e) => setOldPrice(e.target.value)}
                          className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-lg font-serif font-bold focus:ring-2 focus:ring-primary/20 transition-all text-gray-400 line-through"
                        />
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Media Assets</label>
                   <div className="flex flex-col md:flex-row gap-8">
                      <div className="w-full md:w-48 h-48 bg-secondary/30 rounded-[2.5rem] overflow-hidden border border-secondary relative group">
                         <img src={image} className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <FiUpload className="text-white" />
                         </div>
                      </div>
                      <div className="flex-1 space-y-4 flex flex-col justify-center">
                         <div className="space-y-2">
                            <label className="text-[8px] font-bold text-gray-400 uppercase">Image URL</label>
                            <input 
                              type="text" 
                              value={image} 
                              onChange={(e) => setImage(e.target.value)}
                              className="w-full bg-secondary/30 border-0 rounded-2xl p-4 text-xs font-medium"
                            />
                         </div>
                         <div className="relative">
                            <input type="file" id="image-file" onChange={uploadFileHandler} className="hidden" />
                            <label htmlFor="image-file" className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-xl font-bold text-xs cursor-pointer hover:bg-primary hover:text-white transition-all">
                               {loadingUpload ? 'Uploading Atelier Asset...' : 'Upload Boutique Photo ↑'}
                            </label>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category</label>
                      <select 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-sm font-bold appearance-none"
                      >
                         <option value="">Select Category</option>
                         <option value="Short Kurti">Short Kurti</option>
                         <option value="Long Kurti">Long Kurti</option>
                         <option value="Sleeveless Kurti">Sleeveless Kurti</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">In Stock</label>
                      <input 
                        type="number" 
                        value={countInStock} 
                        onChange={(e) => setCountInStock(e.target.value)}
                        className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-sm font-bold"
                      />
                   </div>
                   <div className="flex items-center gap-8 justify-between p-5 bg-secondary/30 rounded-2xl">
                      <div className="space-y-3">
                         <div className="flex items-center gap-3">
                            <input 
                              type="checkbox" 
                              checked={isFeatured} 
                              onChange={(e) => setIsFeatured(e.target.checked)}
                              className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary"
                            />
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Featured</span>
                         </div>
                         <div className="flex items-center gap-3">
                            <input 
                              type="checkbox" 
                              checked={isNewArrival} 
                              onChange={(e) => setIsNewArrival(e.target.checked)}
                              className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary"
                            />
                            <span className="text-[10px] font-bold text-gray-500 uppercase">New Arrival</span>
                         </div>
                      </div>
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                         <FiStar />
                      </div>
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Available Sizes (S, M, L, XL)</label>
                   <input 
                     type="text" 
                     value={sizes} 
                     onChange={(e) => setSizes(e.target.value)}
                     className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all font-serif"
                     placeholder="e.g. S, M, L, XL"
                   />
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Boutique Description</label>
                   <textarea 
                     rows="4"
                     value={description} 
                     onChange={(e) => setDescription(e.target.value)}
                     className="w-full bg-secondary/30 border-0 rounded-2xl p-5 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all italic leading-relaxed"
                     placeholder="Describe the artisanal quality..."
                   ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loadingUpdate}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-serif font-bold py-6 rounded-3xl shadow-2xl shadow-primary/30 transition-all text-xl tracking-widest flex items-center justify-center gap-4"
                >
                  {loadingUpdate ? <Loader /> : (
                    <>SYNC WITH ATELIER <FiCheckCircle size={24} /></>
                  )}
                </button>
             </form>
          </div>
        )}

        {/* Orders View */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-[2rem] shadow-sm border border-white overflow-hidden">
             <div className="p-8 border-b border-secondary">
                <h2 className="text-2xl font-serif font-bold text-gray-900">Sales & Shipments</h2>
             </div>
             {loadingOrders ? <div className="p-20"><Loader /></div> : (
              <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                      <tr className="bg-secondary/50 text-left">
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Revenue</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Status</th>
                        <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary">
                      {orders?.map((order) => (
                        <tr key={order._id} className="hover:bg-secondary/20 transition-colors">
                          <td className="px-8 py-5 text-xs text-gray-400 font-mono">#{order._id.substring(14)}</td>
                          <td className="px-8 py-5 text-sm font-bold text-gray-900">{order.user?.name}</td>
                          <td className="px-8 py-5 text-right font-serif font-bold text-gray-900">₹{order.totalPrice.toLocaleString()}</td>
                          <td className="px-8 py-5 text-center">
                             {order.isDelivered ? 
                               <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-100 uppercase">Delivered</span> : 
                               <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[10px] font-bold border border-amber-100 uppercase">In Transit</span>
                             }
                          </td>
                          <td className="px-8 py-5 text-center">
                            <div className="flex justify-center gap-2">
                              <button onClick={() => window.location.href=`/order/${order._id}`} className="text-gray-400 hover:text-primary font-bold text-xs uppercase underline underline-offset-4">Details</button>
                              {!order.isDelivered && (
                                <button onClick={() => handleDeliver(order._id)} className="bg-primary text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-md">Ship</button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                </table>
              </div>
             )}
          </div>
        )}

        {/* Site Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-white">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2 flex items-center gap-3">
                <FiSettings className="text-primary" /> Homepage & Site Settings
              </h2>
              <p className="text-sm text-gray-400 italic mb-10">All changes below instantly update the live website for all visitors.</p>

              {settingsSaved && (
                <div className="mb-8 bg-green-50 border border-green-200 text-green-700 font-bold rounded-2xl p-4 flex items-center gap-3">
                  <FiCheckCircle size={20} /> Settings saved successfully!
                </div>
              )}

              {/* Hero Image Upload */}
              <div className="bg-secondary/30 rounded-[2rem] p-8 mb-8">
                <h3 className="text-base font-bold text-gray-700 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <FiImage className="text-primary" /> Hero Banner Image
                </h3>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-full md:w-64 h-48 bg-white rounded-2xl overflow-hidden border border-secondary shadow-sm flex-shrink-0">
                    <img
                      src={sHeroImage || siteSettings?.heroImage || '/images/hero_banner_kurti.png'}
                      alt="Hero Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Image URL (paste a link)</label>
                      <input
                        type="text"
                        value={sHeroImage}
                        onChange={(e) => setSHeroImage(e.target.value)}
                        placeholder="https://... or /uploads/..."
                        className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-medium shadow-sm"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="file"
                        id="settings-image-file"
                        onChange={async (e) => {
                          if (!e.target.files[0]) return;
                          const formData = new FormData();
                          formData.append('image', e.target.files[0]);
                          try {
                            const res = await uploadProductImage(formData).unwrap();
                            setSHeroImage(res.imageUrl);
                          } catch { alert('Upload failed'); }
                        }}
                        className="hidden"
                      />
                      <label htmlFor="settings-image-file" className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-xl font-bold text-xs cursor-pointer hover:bg-primary hover:text-white transition-all">
                        {loadingUpload ? 'Uploading...' : <><FiUpload /> Upload New Image from Computer</>}
                      </label>
                    </div>
                    <button
                      onClick={async () => {
                        await updateSetting({ key: 'heroImage', value: sHeroImage });
                        refetchSettings();
                        setSettingsSaved(true);
                        setTimeout(() => setSettingsSaved(false), 3000);
                      }}
                      className="bg-primary text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md hover:bg-primary-dark transition-all"
                    >
                      Save Hero Image
                    </button>
                  </div>
                </div>
              </div>

              {/* Hero Text Settings */}
              <div className="bg-secondary/30 rounded-[2rem] p-8 mb-8">
                <h3 className="text-base font-bold text-gray-700 uppercase tracking-widest mb-6">Hero Text</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Main Title (e.g. "Modern")</label>
                    <input
                      type="text"
                      value={sHeroTitle}
                      onChange={(e) => setSHeroTitle(e.target.value)}
                      className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-bold shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Italic Subtitle (e.g. "Heritage")</label>
                    <input
                      type="text"
                      value={sHeroSubtitle}
                      onChange={(e) => setSHeroSubtitle(e.target.value)}
                      className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-bold shadow-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hero Description</label>
                  <textarea
                    rows="3"
                    value={sHeroDescription}
                    onChange={(e) => setSHeroDescription(e.target.value)}
                    className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-medium shadow-sm italic"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Badge Label (e.g. "Pure Cotton")</label>
                    <input
                      type="text"
                      value={sHeroBadgeLabel}
                      onChange={(e) => setSHeroBadgeLabel(e.target.value)}
                      className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-medium shadow-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Badge Value (e.g. "100% Organic")</label>
                    <input
                      type="text"
                      value={sHeroBadgeValue}
                      onChange={(e) => setSHeroBadgeValue(e.target.value)}
                      className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-medium shadow-sm"
                    />
                  </div>
                </div>
                <button
                  disabled={loadingSettings}
                  onClick={async () => {
                    try {
                      await Promise.all([
                        updateSetting({ key: 'heroTitle', value: sHeroTitle }),
                        updateSetting({ key: 'heroSubtitle', value: sHeroSubtitle }),
                        updateSetting({ key: 'heroDescription', value: sHeroDescription || 'Experience the pinnacle of Kurti Craftsmanship.' }),
                        updateSetting({ key: 'heroBadgeLabel', value: sHeroBadgeLabel }),
                        updateSetting({ key: 'heroBadgeValue', value: sHeroBadgeValue }),
                        updateSetting({ key: 'contactEmail', value: sContactEmail }),
                        updateSetting({ key: 'contactPhone', value: sContactPhone }),
                        updateSetting({ key: 'contactAddress', value: sContactAddress }),
                        updateSetting({ key: 'contactHours', value: sContactHours }),
                      ]);
                      refetchSettings();
                      setSettingsSaved(true);
                      setTimeout(() => setSettingsSaved(false), 3000);
                    } catch { alert('Failed to save settings'); }
                  }}
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-lg hover:bg-primary-dark transition-all flex items-center gap-2"
                >
                  {loadingSettings ? <Loader /> : <><FiCheckCircle /> Save All Text & Contact Settings</>}
                </button>
              </div>

              {/* New Contact Section */}
              <div className="bg-secondary/30 rounded-[2rem] p-8 mt-8">
                <h3 className="text-base font-bold text-gray-700 uppercase tracking-widest mb-6 flex items-center gap-2">
                   <FiMail className="text-primary" /> Contact Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Public Email</label>
                      <input 
                        type="email" 
                        value={sContactEmail} 
                        onChange={(e) => setSContactEmail(e.target.value)}
                        className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-bold shadow-sm"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Store Phone</label>
                      <input 
                        type="text" 
                        value={sContactPhone} 
                        onChange={(e) => setSContactPhone(e.target.value)}
                        className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-bold shadow-sm"
                      />
                   </div>
                </div>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Store Address (HTML allowed)</label>
                      <textarea 
                        rows="3"
                        value={sContactAddress} 
                        onChange={(e) => setSContactAddress(e.target.value)}
                        className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-medium shadow-sm italic"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Business Hours</label>
                      <input 
                        type="text" 
                        value={sContactHours} 
                        onChange={(e) => setSContactHours(e.target.value)}
                        className="w-full bg-white border-0 rounded-2xl p-4 text-sm font-bold shadow-sm font-serif"
                      />
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

