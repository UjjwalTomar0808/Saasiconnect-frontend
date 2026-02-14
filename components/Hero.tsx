import React from 'react';
import { Play, Video, Link as LinkIcon, PhoneCall, Mic, MessageSquare, Plus } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-saasi-dark text-white pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
         <div className="absolute -left-20 top-40 w-[600px] h-[600px] border border-white/10 rounded-full"></div>
         <div className="absolute left-40 top-80 w-[400px] h-[400px] border border-white/10 rounded-full"></div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column: Text & CTAs */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-block px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm font-medium tracking-wide">
            The Best In Secure Communication!
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Stay Connected <br />
            With Best Secure <br />
            <span className="text-saasi-lime">Communication</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
            <button className="flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 hover:bg-white/10 transition text-sm font-medium">
              <LinkIcon size={16} />
              PASTE A LINK
            </button>
            <button className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-saasi-dark hover:bg-gray-100 transition text-sm font-bold">
              <Plus size={16} />
              JOIN
            </button>
            <button className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-saasi-lime text-saasi-dark hover:bg-green-400 transition text-sm font-bold shadow-[0_0_20px_rgba(99,255,72,0.3)]">
              <Video size={16} fill="currentColor" />
              START CALL
            </button>
          </div>
        </div>

        {/* Right Column: Mockup */}
        <div className="relative mt-8 lg:mt-0 lg:translate-x-12">
            {/* Main Window */}
            <div className="bg-gray-800 rounded-3xl p-3 shadow-2xl border border-gray-700 relative w-full max-w-[600px] mx-auto">
               {/* Header of window */}
               <div className="flex justify-between items-center mb-3 px-2">
                 <div className="flex items-center gap-2">
                   <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                   <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                   <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                 </div>
                 <div className="flex items-center gap-2 text-[10px] text-gray-400 bg-black/30 px-2 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    24:01:45
                 </div>
               </div>

               {/* Video Content */}
               <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-[16/10]">
                  <img 
                    src="https://picsum.photos/800/600?random=1" 
                    alt="Main Speaker" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 left-4 bg-white text-black px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg">
                    Hello Guys! <span className="text-gray-500 text-[10px] ml-1">12:45</span>
                  </div>

                  <div className="absolute top-20 right-4 bg-white text-black px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg max-w-[150px]">
                    Quomodo vales? <span className="text-gray-500 text-[10px] ml-1">12:45 ✓✓</span>
                  </div>

                  {/* Name Label */}
                  <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs">
                    Adam Joseph
                  </div>
               </div>

               {/* Thumbnails */}
               <div className="flex gap-3 mt-3 overflow-hidden">
                 {[2, 3, 4].map((i) => (
                   <div key={i} className="relative rounded-lg overflow-hidden flex-1 aspect-video">
                     <img src={`https://picsum.photos/200/150?random=${i}`} className="w-full h-full object-cover" />
                     <div className="absolute bottom-1 left-1 text-[8px] text-white bg-black/50 px-1 rounded">User {i}</div>
                     <div className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
                   </div>
                 ))}
               </div>

               {/* Controls */}
               <div className="flex items-center justify-between mt-4 px-4 pb-2">
                 <div className="flex gap-3">
                   {[Mic, Video, MessageSquare, Plus].map((Icon, idx) => (
                     <div key={idx} className={`w-8 h-8 rounded-full flex items-center justify-center ${idx === 3 ? 'bg-gray-700' : 'bg-blue-600'} text-white`}>
                       <Icon size={14} />
                     </div>
                   ))}
                 </div>
                 <button className="bg-saasi-red hover:bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                   End Call
                 </button>
               </div>
            </div>

            {/* Floating QR Code */}
            <div className="absolute -bottom-12 -left-4 md:left-0 bg-white p-3 rounded-2xl shadow-xl flex flex-col items-center gap-2 animate-bounce hover:animate-none transition-all duration-700">
               <div className="w-20 h-20 bg-gray-900 rounded-lg flex items-center justify-center">
                  {/* Fake QR */}
                  <div className="w-16 h-16 grid grid-cols-4 gap-0.5">
                    {Array.from({length: 16}).map((_, i) => (
                      <div key={i} className={`bg-white ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>
                    ))}
                  </div>
               </div>
               <div className="bg-saasi-lime text-saasi-dark text-[10px] font-bold px-3 py-1 rounded-full">
                 Scan To Join
               </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;