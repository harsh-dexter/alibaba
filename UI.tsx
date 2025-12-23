
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Layers, Search, Bell, User, LogOut, 
  LayoutDashboard, Package, MessageSquare, 
  ShieldCheck, ShoppingBag, History, Building2, Settings, ChevronRight
} from 'lucide-react';
import { useApp } from './context';

export const Badge = ({ children, variant = 'blue' }: { children: React.ReactNode, variant?: 'blue' | 'green' | 'orange' | 'red' | 'gray' }) => {
  const styles = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    green: 'bg-green-50 text-green-700 border-green-100',
    orange: 'bg-orange-50 text-orange-700 border-orange-100',
    red: 'bg-red-50 text-red-700 border-red-100',
    gray: 'bg-gray-50 text-gray-700 border-gray-100',
  };
  return (
    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black border ${styles[variant]} uppercase tracking-widest whitespace-nowrap`}>
      {children}
    </span>
  );
};

export const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
    {children}
  </div>
);

export const Navbar = () => {
  const { role, setRole, logout } = useApp();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-[60] bg-white/90 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-600/30">
            <Layers className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
          </div>
          <span className="text-lg lg:text-xl font-black tracking-tighter text-slate-900 hidden sm:block">TRADEFLOW</span>
        </div>

        <div className="flex-1 max-w-xl relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search factories, products, or vendors..." 
            className="w-full bg-slate-100 border-transparent rounded-2xl py-3 pl-11 pr-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
             <button onClick={() => setRole('RETAILER')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${role === 'RETAILER' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>Retail</button>
             <button onClick={() => setRole('VENDOR')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${role === 'VENDOR' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>Factory</button>
          </div>
          <button onClick={logout} className="p-2.5 bg-slate-100 text-slate-400 hover:text-red-500 rounded-xl transition-colors"><LogOut className="w-5 h-5" /></button>
          <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center cursor-pointer overflow-hidden shadow-sm">
             <img src={`https://ui-avatars.com/api/?name=${role === 'VENDOR' ? 'Global+Tex' : 'City+Apparel'}&background=2563eb&color=fff&bold=true`} alt="User" />
          </div>
        </div>
      </div>
    </header>
  );
};

export const MobileBottomNav = () => {
  const { role, cart } = useApp();
  const location = useLocation();

  const navItems = role === 'VENDOR' ? [
    { label: 'Dash', icon: LayoutDashboard, path: '/' },
    { label: 'Stock', icon: Package, path: '/inventory' },
    { label: 'Chat', icon: MessageSquare, path: '/chat' },
    { label: 'Deals', icon: ShieldCheck, path: '/orders' },
  ] : [
    { label: 'Shop', icon: ShoppingBag, path: '/' },
    { label: 'Cart', icon: History, path: '/cart', badge: cart.length },
    { label: 'Chat', icon: MessageSquare, path: '/chat' },
    { label: 'Orders', icon: Package, path: '/orders' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-200 h-20 flex items-center justify-around z-50 px-2 pb-6">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.label} to={item.path} className={`flex flex-col items-center gap-1.5 transition-all relative px-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
            <item.icon className={`w-5 h-5 ${isActive ? 'fill-blue-50' : ''}`} />
            <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
            {item.badge && item.badge > 0 && (
              <span className="absolute top-0 right-3 bg-red-500 text-white text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                {item.badge}
              </span>
            )}
            {isActive && <span className="absolute -bottom-2 w-1 h-1 bg-blue-600 rounded-full"></span>}
          </Link>
        );
      })}
    </nav>
  );
};

export const Sidebar = () => {
  const { role } = useApp();
  const location = useLocation();

  const navItems = role === 'VENDOR' ? [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Inventory Hub', icon: Package, path: '/inventory' },
    { label: 'Negotiations', icon: MessageSquare, path: '/chat' },
    { label: 'Global Contracts', icon: ShieldCheck, path: '/orders' },
    { label: 'Profile Settings', icon: Settings, path: '/settings' },
  ] : [
    { label: 'Supply Market', icon: ShoppingBag, path: '/' },
    { label: 'Sourcing List', icon: History, path: '/cart' },
    { label: 'Negotiation Hub', icon: MessageSquare, path: '/chat' },
    { label: 'Order Tracking', icon: Package, path: '/orders' },
    { label: 'Business Profile', icon: Building2, path: '/settings' },
  ];

  return (
    <aside className="hidden lg:block w-72 flex-shrink-0">
      <nav className="space-y-2 sticky top-28">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] px-6 mb-6">Operations Center</p>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center justify-between group px-6 py-4 rounded-[1.25rem] font-black text-sm transition-all border ${
                isActive 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 border-blue-600 translate-x-2' 
                : 'text-slate-500 bg-white border-slate-200/60 hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon className={`w-5 h-5 ${isActive ? 'fill-blue-400/30' : 'group-hover:scale-110 transition-transform'}`} />
                {item.label}
              </div>
              {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
