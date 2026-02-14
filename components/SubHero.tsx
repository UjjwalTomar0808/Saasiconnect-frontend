import React from 'react';
import { Apple, CheckCircle2 } from 'lucide-react';

const SubHero: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Image Grid */}
        <div className="relative">
          <div className="bg-gray-100 rounded-[40px] p-6 shadow-inner">
             <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1 row-span-2 rounded-3xl overflow-hidden h-[300px]">
                   <img src="https://picsum.photos/400/600?random=10" alt="Meeting" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden h-[140px]">
                   <img src="https://picsum.photos/400/300?random=11" alt="Participant" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden h-[140px] relative">
                   <img src="https://picsum.photos/400/300?random=12" alt="Participant" className="w-full h-full object-cover" />
                   {/* Overlay name */}
                   <div className="absolute bottom-2 left-2 flex items-center gap-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                      <span>Theresa Webb</span>
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
          
          {/* Floating Controls Overlay */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur shadow-soft px-6 py-2 rounded-full flex gap-6 text-gray-600">
             <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
             <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
             <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
             <div className="w-6 h-6 bg-red-500 rounded-full"></div>
          </div>
        </div>

        {/* Right: Content */}
        <div>
          <div className="inline-block px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-saasi-darktext text-xs font-semibold mb-6">
            Smarter Way To Connect
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-saasi-darktext mb-6 leading-tight">
            Bridging The Gap With <br />
            Next-Gen Technology
          </h2>
          <p className="text-saasi-gray text-lg leading-relaxed mb-10">
            Our platform is built to help businesses, teams, and individuals connect face-to-face no matter where they are in the world. Experience seamless HD video and crystal clear audio.
          </p>

          <div className="flex gap-8 mb-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-[3px] border-saasi-dark flex items-center justify-center text-xl font-bold text-saasi-dark">
                96%
              </div>
              <div>
                <h4 className="font-bold text-saasi-darktext">HD Video</h4>
                <p className="text-sm text-saasi-gray">Call Clarity</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-[3px] border-saasi-dark flex items-center justify-center text-xl font-bold text-saasi-dark">
                97%
              </div>
              <div>
                <h4 className="font-bold text-saasi-darktext">Active Users</h4>
                <p className="text-sm text-saasi-gray">Delivery Speed</p>
              </div>
            </div>
          </div>

          <button className="flex items-center gap-2 bg-saasi-lime hover:bg-green-400 text-saasi-dark font-bold px-8 py-4 rounded-full transition-shadow shadow-lg shadow-green-200">
            <Apple size={20} fill="currentColor" />
            DOWNLOAD APP
          </button>
        </div>
      </div>
    </section>
  );
};

export default SubHero;