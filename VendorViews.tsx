
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Package, DollarSign, MessageSquare, Truck, 
  Globe, AlertTriangle, Plus, X, Image as ImageIcon, Trash2, 
  Edit2, ChevronRight, Search, Filter, Layers, Info, ArrowRight 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useApp } from './context';
import { Badge, Card } from './UI';
import { TieredPrice, Product } from './types';
import { MOCK_INQUIRIES } from './mockData';

export const VendorDashboard = () => {
  const navigate = useNavigate();
  const chartData = [
    { name: 'Jan', sales: 42000 }, { name: 'Feb', sales: 58000 }, { name: 'Mar', sales: 48000 },
    { name: 'Apr', sales: 65000 }, { name: 'May', sales: 72000 }, { name: 'Jun', sales: 88000 },
  ];

  return (
    <div className="space-y-10 pb-32 px-4 lg:px-0">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">Factory Control</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2 italic">Real-time performance analytics</p>
        </div>
        <div className="flex gap-2">
          <Link to="/inventory" className="flex-1 sm:flex-none px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black text-center shadow-lg hover:bg-slate-800 transition-all">Stock Overview</Link>
          <button className="flex-1 sm:flex-none px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black shadow-sm">Export Report</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[
          { label: 'Gross Revenue', value: '$124.5k', icon: DollarSign, color: 'blue', sub: '+14.2%' },
          { label: 'Pending Quotes', value: '38', icon: MessageSquare, color: 'orange', sub: '8 Urgent' },
          { label: 'Active Cargo', value: '112', icon: Truck, color: 'green', sub: 'In Transit' },
          { label: 'Global Rank', value: '#1,242', icon: Globe, color: 'purple', sub: 'Top 5%' },
        ].map((item, i) => (
          <Card key={i} className="p-6 flex flex-col justify-between group hover:border-blue-200 transition-all">
            <div className={`p-3 w-fit rounded-2xl bg-${item.color}-50 text-${item.color}-600 mb-6 group-hover:scale-110 transition-transform`}><item.icon className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
              <h3 className="text-2xl font-black mt-1 text-slate-900">{item.value}</h3>
              <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">{item.sub}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-8 h-[400px]">
           <h3 className="text-lg font-black mb-10 flex items-center gap-2"><Layers className="w-5 h-5 text-blue-600" /> Sales Velocity (USD)</h3>
           <ResponsiveContainer width="100%" height="75%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
              </AreaChart>
           </ResponsiveContainer>
        </Card>
        <Card className="p-8 flex flex-col h-[400px]">
           <h3 className="text-lg font-black mb-8">Priority Leads</h3>
           <div className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar">
              {MOCK_INQUIRIES.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                   <MessageSquare className="w-12 h-12 mb-4" />
                   <p className="text-xs font-black uppercase">No active leads</p>
                </div>
              ) : MOCK_INQUIRIES.map((inq, i) => (
                <div key={i} className="flex gap-4 cursor-pointer group" onClick={() => navigate('/chat')}>
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black shadow-lg group-hover:scale-105 transition-all">{inq.retailerName[0]}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-black truncate text-slate-900">{inq.retailerName}</h4>
                    <p className="text-[10px] font-bold text-blue-600 mt-1 uppercase truncate">{inq.productName}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 self-center" />
                </div>
              ))}
           </div>
           <button className="w-full mt-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">All Conversations</button>
        </Card>
      </div>
    </div>
  );
};

export const InventoryManagement = () => {
  const { vendorProducts, removeFromCart } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = vendorProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8 pb-40 px-4 lg:px-0">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">Factory Listings</h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2 italic">Global inventory synchronization</p>
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1 lg:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search stock..." 
              className="w-full bg-white border border-slate-200 rounded-2xl py-3.5 pl-11 pr-4 text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none"
            />
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-black flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 active:scale-95 transition-all">
            <Plus className="w-5 h-5" /> 
            <span className="hidden sm:inline">Add Product</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-slate-900 text-white border-none flex items-center justify-between">
           <div><p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total SKU Units</p><h3 className="text-3xl font-black mt-2">{vendorProducts.reduce((acc,p) => acc + p.stock, 0).toLocaleString()}</h3></div>
           <Package className="w-10 h-10 text-slate-700" />
        </Card>
        <Card className="p-6 border-orange-100 bg-orange-50 text-orange-700 flex items-center justify-between">
           <div><p className="text-[10px] font-black uppercase tracking-widest text-orange-400">Low Stock Alerts</p><h3 className="text-3xl font-black mt-2">{vendorProducts.filter(p => p.stock < 1000).length}</h3></div>
           <AlertTriangle className="w-10 h-10 text-orange-200" />
        </Card>
        <Card className="p-6 border-slate-200 bg-white flex items-center justify-between">
           <div><p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Market Exposure</p><h3 className="text-3xl font-black mt-2">12.4k</h3></div>
           <Globe className="w-10 h-10 text-slate-100" />
        </Card>
      </div>

      {/* Responsive Table / Card Grid */}
      <div className="space-y-4">
        {/* Desktop Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-8 py-4 bg-slate-100/50 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
          <div className="col-span-6">Product Details</div>
          <div className="col-span-2 text-center">In Stock</div>
          <div className="col-span-2 text-center">MOQ</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <Card className="p-20 text-center flex flex-col items-center border-dashed border-2 bg-slate-50">
               <Package className="w-16 h-16 text-slate-200 mb-6" />
               <h3 className="text-xl font-black text-slate-900">No factory listings found</h3>
               <p className="text-slate-400 mt-2">Start by adding your first wholesale product to the marketplace.</p>
            </Card>
          ) : filtered.map(product => (
            <Card key={product.id} className="p-4 lg:p-6 hover:border-blue-200 transition-all group">
              <div className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-6">
                <div className="col-span-6 flex items-center gap-4">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl overflow-hidden border border-slate-100 shadow-inner flex-shrink-0">
                    <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.name} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base lg:text-lg font-black text-slate-900 truncate">{product.name}</h4>
                    <div className="flex items-center gap-3 mt-2">
                       <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{product.category}</span>
                       <span className="text-slate-200">•</span>
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ID: {product.id}</span>
                    </div>
                  </div>
                </div>
                
                <div className="col-span-2 flex lg:flex-col items-center lg:items-center justify-between lg:justify-center gap-2">
                   <p className="lg:hidden text-[10px] font-black text-slate-400 uppercase">Stock Level</p>
                   <p className={`text-lg font-black ${product.stock < 1000 ? 'text-orange-500' : 'text-slate-900'}`}>{product.stock.toLocaleString()}</p>
                   <div className={`hidden lg:block w-full h-1 bg-slate-100 rounded-full mt-2 max-w-[80px] overflow-hidden`}>
                      <div className={`h-full ${product.stock < 1000 ? 'bg-orange-500' : 'bg-green-500'}`} style={{ width: `${Math.min(100, product.stock / 50)}%` }}></div>
                   </div>
                </div>

                <div className="col-span-2 flex lg:flex-col items-center lg:items-center justify-between lg:justify-center gap-2">
                   <p className="lg:hidden text-[10px] font-black text-slate-400 uppercase">Min Order</p>
                   <Badge variant="blue">{product.moq} UNITS</Badge>
                </div>

                <div className="col-span-2 flex justify-end gap-2 border-t lg:border-none pt-4 lg:pt-0">
                  <button className="flex-1 lg:flex-none p-3 lg:p-4 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all border border-slate-200/60 lg:border-none"><Edit2 className="w-5 h-5 mx-auto" /></button>
                  <button onClick={() => {/* Context handle delete */}} className="flex-1 lg:flex-none p-3 lg:p-4 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-slate-200/60 lg:border-none"><Trash2 className="w-5 h-5 mx-auto" /></button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      
      {isModalOpen && <AddProductModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

const AddProductModal = ({ onClose }: { onClose: () => void }) => {
  const { addVendorProduct } = useApp();
  const [formData, setFormData] = useState({ name: '', category: 'Textiles', description: '', moq: 100, stock: 5000 });
  const [tiers, setTiers] = useState<TieredPrice[]>([{ minQuantity: 100, price: 10 }]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: 'P-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      ...formData,
      image: `https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800&seed=${Math.random()}`,
      priceRange: `$${Math.min(...tiers.map(t => t.price))} - $${Math.max(...tiers.map(t => t.price))}`,
      tiers, vendorId: 'v1', vendorName: 'Global Tex Ltd.', specs: { "Material": "Industrial Grade", "Origin": "Global Hub" }, rating: 5, reviews: 0
    };
    addVendorProduct(newProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-10 bg-slate-900/60 backdrop-blur-sm">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)]">
        <div className="p-8 border-b flex justify-between items-center sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Launch New Listing</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Submit product to the global retail market</p>
          </div>
          <button onClick={onClose} className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-colors"><X className="w-6 h-6" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Product Identity</label>
              <input required placeholder="Commercial Product Name" className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-200 transition-all" onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Global Sector</label>
                <select className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/10" onChange={e => setFormData({...formData, category: e.target.value})}>
                   <option>Textiles</option><option>Electronics</option><option>Machinery</option><option>Packaging</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Min. Commitment</label>
                <input type="number" placeholder="MOQ Units" className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm font-bold outline-none" onChange={e => setFormData({...formData, moq: parseInt(e.target.value)})} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Supply Description</label>
              <textarea placeholder="Technical details, material composition, etc..." className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm font-medium min-h-[120px] outline-none" onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Inventory Depth</label>
              <input type="number" placeholder="Available Units in Warehouse" className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm font-bold outline-none" onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} />
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4">
             <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <Info className="w-5 h-5 text-blue-600 shrink-0" />
                <p className="text-[10px] text-blue-700 font-bold leading-relaxed">Once launched, this product will be immediately visible to all verified retailers on the global marketplace.</p>
             </div>
             <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all active:scale-[0.98]">Launch Listing <ArrowRight className="inline w-6 h-6 ml-2" /></button>
          </div>
        </form>
      </Card>
    </div>
  );
};
