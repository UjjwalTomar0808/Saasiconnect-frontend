import React from 'react';
import { Apple, Grid, Share2, RefreshCw, MessageSquare } from 'lucide-react';

const CTAStrip: React.FC = () => {
  return (
    <div className="max-w-[1280px] mx-auto bg-saasi-dark rounded-[40px] px-8 py-16 md:p-16 relative overflow-hidden text-white flex flex-col lg:flex-row items-center justify-between gap-12">
      
      <div className="relative z-10 max-w-xl">
        <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
          Stay In Touch, Effortlessly <br />
          Join A SassiConnect Now
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex items-center justify-center gap-2 bg-saasi-lime hover:bg-green-400 text-saasi-dark font-bold px-8 py-4 rounded-full transition-transform hover:scale-105 min-w-[200px]">
            <Apple size={20} fill="currentColor" />
            INSTALL TO APPSTORE
          </button>
          <button className="flex items-center justify-center gap-2 bg-white text-saasi-dark font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition min-w-[200px]">
            <Grid size={20} fill="currentColor" />
            INSTALL TO WINDOWS
          </button>
        </div>
      </div>

      {/* Feature Badges - Right Side */}
      <div className="relative z-10 flex flex-col gap-4 items-end">
         <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-3 hover:bg-white/20 transition cursor-default">
              <div className="bg-saasi-lime text-saasi-dark p-2 rounded-lg"><Share2 size={20} /></div>
              <span className="font-semibold text-sm">Smart File Sharing</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-3 hover:bg-white/20 transition cursor-default">
              <div className="bg-saasi-lime text-saasi-dark p-2 rounded-lg"><RefreshCw size={20} /></div>
              <span className="font-semibold text-sm">Cross Platform Sync</span>
            </div>
         </div>
         <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-3 hover:bg-white/20 transition cursor-default w-fit">
            <div className="bg-saasi-lime text-saasi-dark p-2 rounded-lg"><MessageSquare size={20} /></div>
            <span className="font-semibold text-sm">Group Messaging Collaboration</span>
         </div>
      </div>

    </div>
  );
};

export default CTAStrip;