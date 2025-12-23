
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { AppProvider, useApp } from './context';
import { Navbar, MobileBottomNav, Sidebar, Card, Badge } from './UI';
import { LandingPage, AuthPage, RegisterPage } from './AuthViews';
import { RetailerHome, ProductDetail, CartCenter } from './RetailerViews';
import { VendorDashboard, InventoryManagement } from './VendorViews';
import { ChatHub, OrderTracking } from './SharedViews';

const AuthenticatedLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) return <Navigate to="/landing" />;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Navbar />
      <div className="flex-1 max-w-7xl mx-auto w-full lg:px-8 py-6 lg:py-10 flex flex-col lg:flex-row gap-6 lg:gap-12">
        <Sidebar />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
      <MobileBottomNav />
    </div>
  );
};

const RouterContent = () => {
  const { role, isAuthenticated } = useApp();

  return (
    <Router>
      <Routes>
        <Route path="/landing" element={!isAuthenticated ? <LandingPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!isAuthenticated ? <AuthPage /> : <Navigate to="/" />} />
        <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/" />} />
        
        <Route path="/" element={<AuthenticatedLayout>{role === 'RETAILER' ? <RetailerHome /> : <VendorDashboard />}</AuthenticatedLayout>} />
        <Route path="/product/:id" element={<AuthenticatedLayout><ProductDetail /></AuthenticatedLayout>} />
        <Route path="/cart" element={<AuthenticatedLayout><CartCenter /></AuthenticatedLayout>} />
        <Route path="/chat" element={<AuthenticatedLayout><ChatHub /></AuthenticatedLayout>} />
        <Route path="/orders" element={<AuthenticatedLayout><OrderTracking /></AuthenticatedLayout>} />
        <Route path="/inventory" element={<AuthenticatedLayout><InventoryManagement /></AuthenticatedLayout>} />
        <Route path="/settings" element={<AuthenticatedLayout>
          <div className="space-y-8 pb-32">
             <h1 className="text-3xl font-black">Business Profile</h1>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Fixed: Added Card to imports from UI */}
                <Card className="p-10 space-y-8">
                   <div className="flex items-center gap-6">
                      <div className="w-24 h-24 rounded-[2rem] bg-slate-900 text-white flex items-center justify-center text-3xl font-black shadow-2xl">
                        {role === 'VENDOR' ? 'G' : 'C'}
                      </div>
                      <div>
                         <h3 className="text-2xl font-black text-slate-900">{role === 'VENDOR' ? 'Global Tex Ltd.' : 'City Apparel Outlets'}</h3>
                         <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest mt-1">Enterprise Business Account</p>
                      </div>
                   </div>
                   <div className="pt-8 border-t space-y-6">
                      {/* Fixed: Added Badge to imports from UI */}
                      <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Verification Status</span><Badge variant="green">Verified Gold</Badge></div>
                      <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tax ID / VAT</span><span className="font-bold text-slate-900">US-881274-11</span></div>
                      <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Business Level</span><span className="font-black text-blue-600">Enterprise Plus</span></div>
                   </div>
                </Card>
                {/* Fixed: Added Card to imports from UI */}
                <Card className="p-10 border-dashed border-2 border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-center">
                   {/* Fixed: Added ShieldCheck to imports from lucide-react */}
                   <ShieldCheck className="w-16 h-16 text-slate-200 mb-6" />
                   <h4 className="text-lg font-black text-slate-900">KYC Level 3 Required</h4>
                   <p className="text-sm text-slate-400 mt-2 font-medium max-w-xs">To unlock global payments above $100k, please upload your commercial license.</p>
                   <button className="mt-8 px-6 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:border-blue-500 transition-all">Upload Docs</button>
                </Card>
             </div>
          </div>
        </AuthenticatedLayout>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default function App() {
  return (
    <AppProvider>
      <RouterContent />
    </AppProvider>
  );
}
