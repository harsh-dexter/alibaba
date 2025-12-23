
import React, { useState, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { 
  ShoppingBag, Star, Building2, ArrowLeft, ShieldCheck, 
  Minus, Plus, MessageSquare, X, Info, Search, Filter, 
  CheckCircle2, Trash2 // Added missing icons
} from 'lucide-react';
import { useApp } from './context';
import { Badge, Card } from './UI';
import { MOCK_PRODUCTS } from './mockData';

export const RetailerHome = () => {
  const [search, setSearch] = useState('');
  const filteredProducts = MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8 lg:space-y-12 pb-32 px-4 lg:px-0">
      <div className="relative rounded-[2.5rem] overflow-hidden h-64 lg:h-[400px] flex items-center shadow-2xl">
        <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=2000" className="absolute inset-0 w-full h-full object-cover" alt="Hero" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/40 to-transparent"></div>
        <div className="relative z-10 px-8 lg:px-20 max-w-2xl text-white">
          <Badge variant="blue">VERIFIED GLOBAL PARTNERS</Badge>
          <h1 className="text-4xl lg:text-6xl font-black mt-6 leading-tight tracking-tight">Scale your inventory with direct factory trade.</h1>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
             <div className="flex-1 bg-white rounded-2xl flex items-center px-4 py-1 text-slate-900 shadow-xl">
                <Search className="w-5 h-5 text-slate-300" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search manufacturers..." className="w-full bg-transparent border-none p-3 text-sm font-bold focus:ring-0" />
             </div>
             <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">Find Deals</button>
          </div>
        </div>
      </div>

      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl lg:text-4xl font-black text-slate-900 tracking-tight">Supply Hub</h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">Browse the global trade catalog</p>
          </div>
          <div className="flex gap-2">
            <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:border-blue-300 transition-all"><Filter className="w-4 h-4" /> Filter</button>
            <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest">Textiles</button>
            <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest">Machinery</button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
             <Search className="w-12 h-12 text-slate-200 mx-auto mb-4" />
             <h3 className="text-xl font-black text-slate-900">No factory matches found</h3>
             <p className="text-slate-400 font-medium mt-1">Try broadening your search criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {filteredProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group">
                <Card className="h-full group-hover:shadow-2xl transition-all duration-500 border-slate-100 flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur py-1.5 px-3 rounded-xl text-[9px] font-black text-blue-700 shadow-sm">MOQ: {product.moq} UNITS</div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{product.category}</span>
                      <div className="flex items-center gap-1 text-orange-500 text-xs font-black"><Star className="w-3.5 h-3.5 fill-current" /> {product.rating}</div>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[3rem]">{product.name}</h3>
                    <div className="mt-6 pt-6 border-t border-slate-50 flex flex-col gap-3">
                      <p className="text-2xl font-black text-slate-900 tracking-tight">{product.priceRange}</p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest"><Building2 className="w-4 h-4" /> {product.vendorName}</div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useApp();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
  const [qty, setQty] = useState(product.moq);

  const currentPrice = useMemo(() => {
    const tier = product.tiers.sort((a, b) => b.minQuantity - a.minQuantity).find(t => qty >= t.minQuantity);
    return tier ? tier.price : product.tiers[0].price;
  }, [qty, product]);

  return (
    <div className="pb-32 lg:pb-20 space-y-10 px-4 lg:px-0">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-[10px] uppercase tracking-widest transition-all"><ArrowLeft className="w-4 h-4" /> Return to Market</button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-10">
          <Card className="border-none shadow-none">
            <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-inner">
              <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6">
               {[1,2,3,4].map(i => (
                 <div key={i} className="aspect-square rounded-2xl overflow-hidden border-2 border-slate-100 hover:border-blue-500 cursor-pointer transition-all">
                    <img src={`https://picsum.photos/seed/${product.id + i}/400`} className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
          </Card>
          
          <div className="space-y-10">
            <div className="flex gap-10 border-b border-slate-100 overflow-x-auto no-scrollbar">
               <button className="border-b-4 border-blue-600 pb-5 text-xs font-black uppercase tracking-widest text-slate-900">Overview</button>
               <button className="pb-5 text-xs font-black uppercase tracking-widest text-slate-400">Specifications</button>
               <button className="pb-5 text-xs font-black uppercase tracking-widest text-slate-400">Reviews</button>
            </div>
            <div className="prose prose-slate max-w-none">
               <p className="text-lg text-slate-600 leading-relaxed font-medium">{product.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-8 bg-white p-8 rounded-3xl border border-slate-100">
               {Object.entries(product.specs).map(([k, v]) => (
                 <div key={k} className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{k}</p>
                   <p className="text-sm font-bold text-slate-900">{v}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="p-8 lg:p-12 border-slate-200 lg:sticky lg:top-28 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)]">
            <div className="mb-8 pb-8 border-b border-slate-100">
              <div className="flex justify-between items-start mb-6">
                 <Badge variant="green">VERIFIED FACTORY STOCK</Badge>
                 <div className="flex items-center gap-1.5 text-blue-600 font-black text-[10px] uppercase tracking-widest"><ShieldCheck className="w-4 h-4" /> SECURE TRADE</div>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-[1.2]">{product.name}</h1>
              <p className="text-blue-600 text-4xl lg:text-5xl font-black mt-6 tracking-tighter">${currentPrice.toFixed(2)} <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">/ unit</span></p>
            </div>

            <div className="space-y-10">
              <div>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">WHOLESALE TIERS</h3>
                <div className="grid grid-cols-3 gap-3">
                  {product.tiers.map((tier) => (
                    <div key={tier.minQuantity} className={`p-4 rounded-2xl border text-center transition-all ${qty >= tier.minQuantity ? 'bg-blue-50 border-blue-300 ring-4 ring-blue-500/10' : 'bg-slate-50 border-slate-100'}`}>
                      <p className="text-[9px] font-black text-slate-400 uppercase">{tier.minQuantity}+ UNITS</p>
                      <p className="text-base font-black text-slate-900 mt-2">${tier.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                   <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">SOURCING QUANTITY</h3>
                   <span className="text-[10px] font-bold text-slate-400">MIN. {product.moq} UNITS</span>
                </div>
                <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-2 border border-slate-100">
                  <div className="flex items-center gap-1">
                    <button onClick={() => setQty(Math.max(product.moq, qty - 100))} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm border border-slate-100 hover:text-blue-600 transition-all"><Minus className="w-5 h-5" /></button>
                    <input type="number" value={qty} onChange={(e) => setQty(Math.max(product.moq, parseInt(e.target.value) || 0))} className="bg-transparent w-24 text-center font-black text-xl focus:outline-none" />
                    <button onClick={() => setQty(qty + 100)} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm border border-slate-100 hover:text-blue-600 transition-all"><Plus className="w-5 h-5" /></button>
                  </div>
                  <div className="flex-1 text-right pr-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase">ESTIMATED TOTAL</p>
                    <p className="text-2xl font-black text-slate-900 tracking-tighter">${(qty * currentPrice).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex flex-col gap-4 pt-4">
                <button onClick={() => { addToCart(product, qty); navigate('/cart'); }} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all active:scale-[0.98]">Add to Sourcing List</button>
                <button className="w-full py-5 bg-white text-blue-600 border-2 border-blue-50 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all">Direct Message Factory</button>
              </div>

              <div className="mt-10 pt-10 border-t border-slate-100 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                   <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black border border-slate-100 shadow-xl">{product.vendorName[0]}</div>
                   <div>
                     <h4 className="font-bold text-slate-900 text-lg leading-none">{product.vendorName}</h4>
                     {/* Fixed: Added CheckCircle2 icon */}
                     <p className="text-[10px] text-green-600 font-black uppercase mt-2 tracking-widest flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> TOP RATED VENDOR</p>
                   </div>
                 </div>
                 <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-600 transition-all"><Info className="w-6 h-6" /></button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 flex gap-3 z-40 pb-safe">
         <button onClick={() => { addToCart(product, qty); navigate('/cart'); }} className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-600/20 active:scale-95">Send Inquiry</button>
         <button className="p-4 bg-slate-100 border border-slate-200 text-blue-600 rounded-2xl font-black active:scale-95"><MessageSquare className="w-7 h-7" /></button>
      </div>
    </div>
  );
};

export const CartCenter = () => {
  const { cart, removeFromCart, updateCartQty, clearCart } = useApp();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => {
    const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
    if (!product) return acc;
    const price = product.tiers.sort((a, b) => b.minQuantity - a.minQuantity).find(t => item.quantity >= t.minQuantity)?.price || product.tiers[0].price;
    return acc + (price * item.quantity);
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4 bg-white rounded-[3rem] border border-dashed border-slate-200 mx-4 lg:mx-0">
        <div className="bg-slate-50 p-10 rounded-full mb-8"><ShoppingBag className="w-16 h-16 text-slate-200" /></div>
        <h2 className="text-3xl font-black text-slate-900">Your sourcing list is empty</h2>
        <p className="text-slate-400 font-medium mt-3 text-center max-w-sm">Global commerce starts with a single product. Start browsing factories to build your list.</p>
        <button onClick={() => navigate('/')} className="mt-10 px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-600/20 hover:scale-105 transition-all">Explore Marketplace</button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-32 px-4 lg:px-0">
      <div className="flex justify-between items-end">
         <div>
            <h1 className="text-3xl lg:text-5xl font-black text-slate-900 tracking-tight">Sourcing List</h1>
            <p className="text-slate-400 font-medium mt-2 italic">Confirm your wholesale quantities to initiate negotiations</p>
         </div>
         {/* Fixed: Added Trash2 icon */}
         <button onClick={clearCart} className="hidden sm:flex items-center gap-2 text-red-500 font-black text-[10px] uppercase tracking-widest"><Trash2 className="w-4 h-4" /> Clear All</button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => {
             const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
             const price = product?.tiers.sort((a, b) => b.minQuantity - a.minQuantity).find(t => item.quantity >= t.minQuantity)?.price || (product?.tiers[0].price || 0);
             return (
              <Card key={item.productId} className="p-6 lg:p-8 flex gap-6 lg:gap-10 hover:border-blue-200 transition-all group">
                <img src={item.image} className="w-24 h-24 lg:w-40 lg:h-40 rounded-2xl object-cover border border-slate-100 group-hover:scale-105 transition-transform" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-black text-slate-900 text-lg lg:text-xl line-clamp-1">{item.name}</h3>
                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-2 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> {item.vendorName}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.productId)} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><X className="w-6 h-6" /></button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                       <button onClick={() => updateCartQty(item.productId, item.quantity - 100)} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-blue-600 transition-all"><Minus className="w-4 h-4" /></button>
                       <span className="text-lg font-black w-16 text-center">{item.quantity}</span>
                       <button onClick={() => updateCartQty(item.productId, item.quantity + 100)} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-blue-600 transition-all"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Estimated Line Total</p>
                       <p className="text-2xl font-black text-slate-900 tracking-tighter">${(price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </Card>
             );
          })}
        </div>
        
        <div className="space-y-6">
           <Card className="p-8 lg:p-10 border-slate-200 bg-slate-900 text-white h-fit shadow-2xl">
              <h3 className="text-2xl font-black mb-8">Summary</h3>
              <div className="space-y-6">
                <div className="flex justify-between text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                  <span>Target Units</span>
                  <span className="text-white">{cart.reduce((acc, i) => acc + i.quantity, 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                  <span>Factory Partners</span>
                  <span className="text-white">{new Set(cart.map(i => i.vendorId)).size}</span>
                </div>
                <div className="pt-8 border-t border-slate-800 flex justify-between items-end">
                   <span className="text-xl font-black">Subtotal Est.</span>
                   <span className="text-4xl font-black text-blue-500 tracking-tighter">${total.toLocaleString()}</span>
                </div>
              </div>
              <button onClick={() => { navigate('/chat'); clearCart(); }} className="w-full mt-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all active:scale-[0.98]">Request Wholesale Quotation</button>
              <p className="text-[9px] text-center text-slate-500 font-black uppercase mt-6 tracking-[0.2em] leading-relaxed">Quotes are finalized during the negotiation phase with each vendor.</p>
           </Card>
           
           <Card className="p-8 border-blue-100 bg-blue-50/50">
              <div className="flex gap-4">
                 <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" />
                 <div>
                    <h4 className="font-black text-blue-900 text-sm">TradeFlow Assurance</h4>
                    <p className="text-xs text-blue-700 mt-1 font-medium leading-relaxed">Every transaction on this list is protected by our global trade protection escrow. Pay only when goods are verified.</p>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};
