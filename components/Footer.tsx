import React from 'react';
import { ArrowUpRight, Apple, Grid } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-saasi-offwhite pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-saasi-lime rounded flex items-center justify-center">
                <div className="grid grid-cols-2 gap-[2px]">
                  <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tight text-saasi-dark">SAASI</span>
            </div>
            
            <p className="text-saasi-gray leading-relaxed max-w-sm">
              Empower your teams, streamlined your processes, and achieve your goals with.
            </p>

            <div className="bg-white p-2 pl-6 rounded-full shadow-sm flex items-center justify-between max-w-sm border border-gray-200">
              <input type="email" placeholder="Email Address" className="outline-none text-sm w-full text-gray-600 bg-transparent placeholder-gray-400" />
              <button className="bg-saasi-lime hover:bg-green-400 text-saasi-dark text-xs font-bold px-6 py-3 rounded-full flex items-center gap-2 transition-colors">
                SUBSCRIBE <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-8">
             <div>
                <h4 className="font-bold text-saasi-dark mb-6">Product</h4>
                <ul className="space-y-4 text-sm text-saasi-gray">
                   <li><a href="#" className="hover:text-saasi-dark transition">Pricing</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Integration</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Features</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Templates</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Changelog</a></li>
                </ul>
             </div>
             <div>
                <h4 className="font-bold text-saasi-dark mb-6">Company</h4>
                <ul className="space-y-4 text-sm text-saasi-gray">
                   <li><a href="#" className="hover:text-saasi-dark transition">About Us</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Our Blog</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">In The Pass</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Our Blog</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Community</a></li>
                </ul>
             </div>
             <div>
                <h4 className="font-bold text-saasi-dark mb-6">Resources</h4>
                <ul className="space-y-4 text-sm text-saasi-gray">
                   <li><a href="#" className="hover:text-saasi-dark transition">On-Boarding</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Help Center</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Perks Benefits</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Partnerships</a></li>
                   <li><a href="#" className="hover:text-saasi-dark transition">Work With Us</a></li>
                </ul>
             </div>
          </div>

          {/* Store Buttons Column */}
          <div className="lg:col-span-2 space-y-4">
             <h4 className="font-bold text-saasi-dark mb-6">Download App</h4>
             <button className="w-full bg-black text-white rounded-xl px-4 py-3 flex items-center gap-3 hover:bg-gray-800 transition">
                <Apple size={24} />
                <div className="text-left">
                   <div className="text-[10px] leading-none text-gray-400">Download on the</div>
                   <div className="text-sm font-bold leading-none mt-1">App Store</div>
                </div>
             </button>
             <button className="w-full bg-black text-white rounded-xl px-4 py-3 flex items-center gap-3 hover:bg-gray-800 transition">
                <div className="grid grid-cols-2 gap-0.5">
                   <div className="w-2.5 h-2.5 bg-red-500"></div>
                   <div className="w-2.5 h-2.5 bg-green-500"></div>
                   <div className="w-2.5 h-2.5 bg-blue-500"></div>
                   <div className="w-2.5 h-2.5 bg-yellow-500"></div>
                </div>
                <div className="text-left">
                   <div className="text-[10px] leading-none text-gray-400">Get it from</div>
                   <div className="text-sm font-bold leading-none mt-1">Microsoft</div>
                </div>
             </button>
          </div>

        </div>

        {/* Support Banner */}
        <div className="mb-12">
           <div className="inline-block px-4 py-1.5 rounded-full bg-gray-200 border border-gray-300 text-saasi-darktext text-xs font-semibold mb-6">
             Get In Touch With Us Today
           </div>
           <div className="flex flex-col md:flex-row items-end md:items-center justify-between gap-6 group cursor-pointer">
              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter text-saasi-dark leading-none group-hover:text-saasi-lime transition-colors duration-500">
                NEED SUPPORT
              </h1>
              <div className="w-20 h-20 md:w-24 md:h-24 bg-saasi-dark rounded-full flex items-center justify-center text-white transition-transform group-hover:rotate-45 group-hover:bg-saasi-lime group-hover:text-saasi-dark">
                 <ArrowUpRight size={48} />
              </div>
           </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-saasi-gray pt-8 border-t border-gray-200">
           <p>Copyright @2025 SaaS. All Right Reserved</p>
           <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-saasi-dark">Your Privacy</a>
             <span>|</span>
             <a href="#" className="hover:text-saasi-dark">Terms Of Conditions</a>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;