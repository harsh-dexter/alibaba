
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Globe, MessageSquare, ShieldCheck, ArrowRight, LogIn, Building2, CheckCircle2, Zap } from 'lucide-react';
import { useApp } from './context';
import { Badge, Card } from './UI';
import { UserRole } from './types';

export const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg shadow-lg shadow-blue-600/20"><Layers className="w-5 h-5 text-white" /></div>
          <span className="text-xl font-black tracking-tighter">TRADEFLOW</span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => navigate('/login')} className="hidden sm:block px-5 py-2.5 text-slate-600 font-bold hover:text-blue-600">Log In</button>
          <button onClick={() => navigate('/register')} className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">Join Marketplace</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-24 text-center">
        <Badge variant="blue">GLOBAL SUPPLY CHAIN INFRASTRUCTURE</Badge>
        <h1 className="text-4xl lg:text-7xl font-black text-slate-900 mt-8 leading-[1.1] tracking-tight">
          Direct Factory Sourcing.<br/><span className="text-blue-600">Zero Middlemen.</span>
        </h1>
        <p className="text-slate-500 text-base lg:text-xl mt-6 max-w-2xl mx-auto font-medium leading-relaxed">
          The world's most trusted B2B platform for high-volume trade. Direct negotiation, secure payments, and verified global manufacturers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button onClick={() => navigate('/register')} className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-600/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
            Register Business <ArrowRight className="w-5 h-5" />
          </button>
          <button onClick={() => navigate('/login')} className="px-8 py-4 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all">
            Browse Market
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 lg:mt-32">
          {[
            { title: '10k+ Verified Units', desc: 'Direct access to manufacturing hubs in India, China, and Vietnam.', icon: Globe },
            { title: 'Dynamic Bidding', icon: Zap, desc: 'Real-time negotiation interface for bulk contract optimization.' },
            { title: 'Trade Assurance', icon: ShieldCheck, desc: 'Every dollar protected until the container reaches your dock.' },
          ].map((feature, i) => (
            <div key={i} className="p-10 text-left bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-500">
               <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm mb-8 group-hover:scale-110 transition-transform">
                 <feature.icon className="w-7 h-7" />
               </div>
               <h3 className="text-2xl font-black text-slate-900">{feature.title}</h3>
               <p className="text-slate-500 mt-4 font-medium leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export const AuthPage = () => {
  const { login } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('RETAILER');

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-10 shadow-2xl border-none">
        <div className="text-center mb-10">
          <div className="bg-blue-600 p-3 rounded-2xl inline-block shadow-lg shadow-blue-600/20 mb-6"><Layers className="w-8 h-8 text-white" /></div>
          <h2 className="text-3xl font-black text-slate-900">Welcome Back</h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-3">Access your corporate dashboard</p>
        </div>

        <div className="space-y-6">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            <button onClick={() => setSelectedRole('RETAILER')} className={`flex-1 py-3.5 rounded-xl text-xs font-black uppercase transition-all ${selectedRole === 'RETAILER' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Buyer Hub</button>
            <button onClick={() => setSelectedRole('VENDOR')} className={`flex-1 py-3.5 rounded-xl text-xs font-black uppercase transition-all ${selectedRole === 'VENDOR' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Vendor Hub</button>
          </div>

          <div className="space-y-4">
            <input type="email" placeholder="Corporate Email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/10 outline-none font-medium" />
            <input type="password" placeholder="Password" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500/10 outline-none font-medium" />
          </div>

          <button onClick={() => login(selectedRole)} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
            Enter Workspace <LogIn className="w-5 h-5" />
          </button>
          
          <p className="text-center text-xs font-bold text-slate-400">
            Forgot password? <span className="text-blue-600 cursor-pointer hover:underline">Contact Admin</span>
          </p>
        </div>
      </Card>
    </div>
  );
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [role, setRole] = useState<UserRole>('RETAILER');

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      <div className="lg:flex-1 bg-slate-900 p-12 lg:p-24 text-white flex flex-col justify-between overflow-hidden relative">
         <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
         <div>
            <div className="flex items-center gap-2 mb-20 cursor-pointer" onClick={() => navigate('/landing')}>
              <div className="bg-blue-600 p-1.5 rounded-lg"><Layers className="w-5 h-5 text-white" /></div>
              <span className="text-xl font-black tracking-tighter">TRADEFLOW</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">Onboard your <br/><span className="text-blue-500">Enterprise.</span></h1>
            <p className="text-slate-400 mt-6 text-xl max-w-md font-medium">Join thousands of verified businesses scaling their operations worldwide.</p>
         </div>
         <div className="mt-20 flex gap-12">
            <div><p className="text-3xl font-black text-blue-500">100%</p><p className="text-sm font-bold uppercase text-slate-500 tracking-widest mt-1">Verified</p></div>
            <div><p className="text-3xl font-black text-blue-500">Secured</p><p className="text-sm font-bold uppercase text-slate-500 tracking-widest mt-1">Transactions</p></div>
         </div>
      </div>
      
      <div className="lg:w-[600px] p-12 lg:p-24 bg-slate-50 overflow-y-auto">
        <h2 className="text-3xl font-black text-slate-900 mb-8">Business Registration</h2>
        <div className="space-y-8">
           <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200">
              <button onClick={() => setRole('RETAILER')} className={`flex-1 py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${role === 'RETAILER' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}>I am a Buyer</button>
              <button onClick={() => setRole('VENDOR')} className={`flex-1 py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${role === 'VENDOR' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}>I am a Vendor</button>
           </div>
           
           <div className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
               <input placeholder="First Name" className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none" />
               <input placeholder="Last Name" className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none" />
             </div>
             <input placeholder="Company Legal Name" className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none" />
             <input placeholder="Tax ID / Registration Number" className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none" />
             <input type="email" placeholder="Work Email Address" className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none" />
             <input type="password" placeholder="Create Password" className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 outline-none" />
           </div>

           <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
             <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
             <p className="text-xs text-blue-700 font-medium">By registering, you agree to our Terms of Sourcing and Global Trade Compliance protocols.</p>
           </div>

           <button onClick={() => login(role)} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all active:scale-[0.98]">Complete Registration</button>
           <p className="text-center text-sm font-bold text-slate-400">Already have a business account? <span onClick={() => navigate('/login')} className="text-blue-600 cursor-pointer hover:underline">Log In</span></p>
        </div>
      </div>
    </div>
  );
};
