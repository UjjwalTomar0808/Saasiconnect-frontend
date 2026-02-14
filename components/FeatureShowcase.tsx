import React from 'react';
import { Video, MessagesSquare, MonitorSmartphone, Play, Plus } from 'lucide-react';

const FeatureShowcase: React.FC = () => {
  return (
    <section className="bg-saasi-dark py-24 text-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 space-y-24">
        
        {/* Block A: High Quality Video Calls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="order-2 lg:order-1">
              <div className="w-16 h-16 bg-saasi-lime rounded-2xl flex items-center justify-center text-saasi-dark mb-6">
                <Video size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">High Quality Video Calls</h3>
              <p className="text-gray-400 leading-relaxed max-w-md">
                Make crystal-clear video and audio calls minimal lag. Enjoy HD quality whether you're in a meeting, giving presentation, chatting with friend family.
              </p>
           </div>
           
           <div className="order-1 lg:order-2 relative bg-white rounded-3xl p-2 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
               <img src="https://picsum.photos/600/400?random=20" className="rounded-2xl w-full" alt="Video Call" />
               
               {/* Floating secondary window */}
               <div className="absolute -bottom-6 -left-6 w-40 bg-gray-800 p-1 rounded-xl shadow-xl border-2 border-white">
                 <img src="https://picsum.photos/160/120?random=21" className="rounded-lg w-full" alt="Participant" />
                 <div className="absolute bottom-2 left-2 text-[10px] bg-black/50 px-1 rounded text-white">Theresa Webb</div>
               </div>
           </div>
        </div>

        {/* Block B: Messenger Group Chatting */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="relative">
              <div className="bg-gradient-to-br from-white/10 to-transparent p-6 rounded-[40px] border border-white/5">
                 <div className="bg-white rounded-2xl p-4 shadow-lg max-w-sm mx-auto text-black">
                    <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Your Seamless Communication</div>
                    <img src="https://picsum.photos/400/300?random=22" className="w-full rounded-xl mb-4" alt="Chat Context" />
                    
                    {/* Embedded Contact Card Popup */}
                    <div className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white p-4 rounded-3xl shadow-2xl w-56 animate-bounce hover:animate-none">
                       <div className="flex flex-col items-center text-center">
                          <img src="https://picsum.photos/100/100?random=23" className="w-16 h-16 rounded-full mb-2 object-cover" alt="User" />
                          <h4 className="font-bold text-sm">Brittani Seagle</h4>
                          <p className="text-[10px] text-gray-400 mb-3">info@example.com</p>
                          <div className="flex gap-2 w-full justify-center">
                             <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center"><Video size={14} /></div>
                             <div className="w-8 h-8 rounded-full bg-orange-400 text-white flex items-center justify-center"><MonitorSmartphone size={14} /></div>
                          </div>
                          <div className="mt-4 flex -space-x-2">
                             {[1,2,3].map(i => (
                               <img key={i} src={`https://picsum.photos/50/50?random=${23+i}`} className="w-6 h-6 rounded-full border border-white" />
                             ))}
                             <div className="w-6 h-6 rounded-full bg-saasi-dark text-[8px] text-white flex items-center justify-center border border-white">15+</div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div>
              <div className="w-16 h-16 bg-saasi-lime rounded-2xl flex items-center justify-center text-saasi-dark mb-6">
                <MessagesSquare size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Messenger Group Chatting</h3>
              <p className="text-gray-400 leading-relaxed max-w-md">
                Create group chats for seamless communication with multiple people. Whether for work fun share files, send updates, and collaborate in real time.
              </p>
           </div>
        </div>

        {/* Block C: Multiple Device Connected */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div>
              <div className="w-16 h-16 bg-saasi-lime rounded-2xl flex items-center justify-center text-saasi-dark mb-6">
                <MonitorSmartphone size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Multiple Device Connected</h3>
              <p className="text-gray-400 leading-relaxed max-w-md mb-8">
                Access your chats, calls, and files from any device, with automatic syncing across your phone, tablet, and desktop for uninterrupted communication.
              </p>
           </div>

           <div className="relative">
              {/* Laptop Frame */}
              <div className="bg-gray-700 rounded-t-2xl p-2 w-full max-w-lg mx-auto">
                 <div className="bg-gray-900 aspect-video rounded-lg overflow-hidden relative">
                    <img src="https://picsum.photos/600/400?random=25" className="w-full h-full object-cover opacity-80" />
                    {/* Grid of users inside laptop */}
                    <div className="absolute top-0 left-0 w-full h-full p-2 grid grid-cols-3 gap-1">
                        {[1,2,3].map(n => <div key={n} className="bg-gray-800 rounded"></div>)}
                    </div>
                 </div>
              </div>
              <div className="bg-gray-600 h-3 w-full max-w-lg mx-auto rounded-b-xl mb-1"></div>
              <div className="bg-gray-700 h-1 w-1/3 mx-auto rounded-b-lg"></div>

              {/* Phone Frame Overlay */}
              <div className="absolute bottom-0 right-0 lg:-right-4 w-28 bg-black rounded-[20px] p-1.5 border border-gray-700 shadow-2xl">
                 <div className="bg-gray-800 rounded-[16px] aspect-[9/18] overflow-hidden relative">
                    <img src="https://picsum.photos/300/600?random=26" className="w-full h-full object-cover" />
                    {/* Fake call UI */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                       <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"><Plus size={12} className="rotate-45"/></div>
                       <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white"><Video size={12}/></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Bottom Stats & CTA */}
        <div className="flex flex-col items-center pt-12 border-t border-white/10">
           <div className="flex items-center gap-2 mb-8 text-sm">
             <span className="text-white">Excellent</span>
             <div className="flex text-yellow-400 gap-1">
               {'★★★★★'.split('').map((s,i) => <span key={i}>{s}</span>)}
             </div>
             <span className="text-gray-400">Based On 20,233+ Reviews</span>
           </div>
           
           <div className="flex flex-col sm:flex-row gap-6">
              <button className="flex items-center gap-2 bg-saasi-lime hover:bg-green-400 text-saasi-dark font-bold px-8 py-4 rounded-full transition-transform hover:scale-105">
                 <Plus size={18} />
                 START CHATTING NOW
              </button>
              <button className="flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition">
                 FREE WATCH DEMO
              </button>
           </div>
        </div>

      </div>
    </section>
  );
};

export default FeatureShowcase;