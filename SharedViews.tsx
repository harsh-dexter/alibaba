
import React, { useState } from 'react';
import { Send, Plus, Filter, ArrowLeft, ChevronRight, Package, ShieldCheck, MoreVertical, MessageSquare, History } from 'lucide-react';
import { useApp } from './context';
import { Card, Badge } from './UI';
import { MOCK_CONVERSATIONS, MOCK_ORDERS } from './mockData';
import { Conversation } from './types';

export const ChatHub = () => {
  const [activeConv, setActiveConv] = useState<Conversation | null>(MOCK_CONVERSATIONS[0]);
  const [inputText, setInputText] = useState('');
  const { role } = useApp();

  const handleSend = () => {
    if (!inputText.trim() || !activeConv) return;
    const newMessage = { id: Date.now().toString(), senderId: role === 'VENDOR' ? 'v1' : 'r1', text: inputText, timestamp: 'Just now' };
    setActiveConv({ ...activeConv, messages: [...activeConv.messages, newMessage] });
    setInputText('');
  };

  return (
    <div className="h-[calc(100vh-16rem)] lg:h-[calc(100vh-12rem)] flex gap-8 px-4 lg:px-0 pb-20 lg:pb-0">
      <Card className={`w-full lg:w-[380px] flex-shrink-0 flex flex-col ${activeConv && 'hidden lg:flex'}`}>
        <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
           <h2 className="text-2xl font-black text-slate-900">Negotiations</h2>
           <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl"><Filter className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
          {MOCK_CONVERSATIONS.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
               <Package className="w-12 h-12 mb-4" />
               <p className="text-[10px] font-black uppercase tracking-widest">No active negotiations</p>
            </div>
          ) : MOCK_CONVERSATIONS.map(conv => (
            <div 
              key={conv.id} 
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${activeConv?.id === conv.id ? 'bg-blue-600 border-blue-600 shadow-xl shadow-blue-600/20 translate-x-1' : 'bg-white border-slate-100 hover:border-blue-200'}`} 
              onClick={() => setActiveConv(conv)}
            >
              <div className="flex justify-between items-start mb-2">
                 <h4 className={`font-black text-sm ${activeConv?.id === conv.id ? 'text-white' : 'text-slate-900'}`}>{conv.participantName}</h4>
                 <span className={`text-[8px] font-bold ${activeConv?.id === conv.id ? 'text-blue-200' : 'text-slate-400'}`}>10:05 AM</span>
              </div>
              <p className={`text-[9px] font-black uppercase tracking-widest mb-3 ${activeConv?.id === conv.id ? 'text-blue-200/80' : 'text-blue-600'}`}>{conv.productName}</p>
              <p className={`text-xs truncate ${activeConv?.id === conv.id ? 'text-blue-50' : 'text-slate-500'} font-medium`}>{conv.lastMessage}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className={`flex-1 flex flex-col bg-slate-50/50 ${!activeConv && 'hidden lg:flex'} border-slate-200 relative`}>
        {activeConv ? (
          <>
            <div className="p-4 lg:p-6 bg-white border-b flex items-center justify-between z-10 sticky top-0 shadow-sm">
              <div className="flex items-center gap-4">
                <button onClick={() => setActiveConv(null)} className="lg:hidden p-2 text-slate-400 hover:text-blue-600"><ArrowLeft className="w-6 h-6" /></button>
                <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black lg:text-xl shadow-lg shadow-blue-600/20">{activeConv.participantName[0]}</div>
                <div>
                  <h3 className="font-black text-slate-900 leading-none text-sm lg:text-lg">{activeConv.participantName}</h3>
                  <div className="flex items-center gap-2 mt-2">
                     <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                     <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Active Quotation Phase</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <button className="hidden lg:block px-6 py-3 bg-blue-600 text-white rounded-xl text-xs font-black shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all">Generate Contract</button>
                 <button className="p-3 text-slate-300 hover:text-slate-900"><MoreVertical className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-10 no-scrollbar">
              <div className="flex flex-col items-center gap-3">
                 <Badge variant="gray">Oct 28 • Wholesale Inquiry Start</Badge>
                 <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.25em]">{activeConv.productName}</p>
              </div>
              {activeConv.messages.map(msg => {
                const isMe = (role === 'VENDOR' && msg.senderId === 'v1') || (role === 'RETAILER' && msg.senderId === 'r1');
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] lg:max-w-[65%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                      <div className={`p-4 lg:p-5 rounded-[1.5rem] text-sm font-medium leading-relaxed shadow-sm ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-slate-200/50'}`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] font-black text-slate-300 mt-2 uppercase tracking-tighter">{msg.timestamp}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 lg:p-6 bg-white border-t sticky bottom-0 z-10">
              <div className="flex gap-3 items-center bg-slate-100/50 rounded-2xl p-2 border border-slate-200">
                <button className="p-2.5 text-slate-400 hover:text-blue-600"><Plus className="w-5 h-5" /></button>
                <input 
                  value={inputText} 
                  onChange={e => setInputText(e.target.value)} 
                  onKeyDown={e => e.key === 'Enter' && handleSend()} 
                  placeholder="Type a proposal or inquiry..." 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm p-2 font-medium" 
                />
                <button onClick={handleSend} className="bg-blue-600 text-white p-3.5 rounded-xl shadow-lg transition-all active:scale-90 hover:bg-blue-700">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-20 text-slate-300">
             <MessageSquare className="w-20 h-20 mb-6 opacity-20" />
             <h3 className="text-xl font-black text-slate-400">Select a negotiation to view</h3>
             <p className="text-sm font-medium mt-2 max-w-xs">Global trade happens through direct communication. Connect with your partners here.</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export const OrderTracking = () => (
  <div className="space-y-8 pb-40 px-4 lg:px-0">
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">Enterprise Logistics</h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2 italic">Real-time supply chain visibility</p>
      </div>
      <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
         <button className="px-5 py-2 rounded-lg text-[10px] font-black uppercase bg-white text-blue-600 shadow-sm">All Orders</button>
         <button className="px-5 py-2 rounded-lg text-[10px] font-black uppercase text-slate-400">In Transit</button>
      </div>
    </div>
    
    <div className="grid gap-6">
      {MOCK_ORDERS.length === 0 ? (
        <Card className="p-32 text-center flex flex-col items-center border-dashed border-2 bg-slate-50">
           <Package className="w-16 h-16 text-slate-200 mb-6" />
           <p className="text-lg font-black text-slate-400 uppercase tracking-widest">No confirmed orders yet</p>
        </Card>
      ) : MOCK_ORDERS.map(o => (
        <Card key={o.id} className="p-6 lg:p-10 flex flex-col lg:flex-row items-center justify-between hover:border-blue-200 transition-all cursor-pointer group gap-8">
          <div className="w-full lg:w-auto flex items-center gap-6 lg:gap-8">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-3xl bg-slate-50 flex items-center justify-center border border-slate-100 shadow-inner group-hover:scale-110 transition-transform">
              <Package className="w-8 h-8 lg:w-10 lg:h-10 text-slate-200" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                 <p className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em]">Transaction #{o.id}</p>
                 <Badge variant="blue">{o.status}</Badge>
              </div>
              <h4 className="text-xl font-black text-slate-900">{o.productName}</h4>
              <div className="flex flex-wrap items-center gap-4 mt-3">
                 <p className="text-xs text-slate-400 font-bold uppercase flex items-center gap-1.5"><History className="w-4 h-4" /> Initiated {o.orderDate}</p>
                 <span className="hidden sm:inline text-slate-200">•</span>
                 <p className="text-xs text-slate-900 font-black flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-500" /> Insured by TradeFlow</p>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-auto flex items-center justify-between lg:justify-end gap-10 border-t lg:border-none pt-6 lg:pt-0">
             <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Value</p>
                <p className="text-2xl font-black text-slate-900 tracking-tighter">${o.totalValue.toLocaleString()}</p>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl text-slate-300 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                <ChevronRight className="w-7 h-7" />
             </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);
