import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Dribbble, Youtube, Github } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-saasi-offwhite">
      <div className="max-w-[1280px] mx-auto px-6">
         <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-gray-200 border border-gray-300 text-saasi-darktext text-xs font-semibold mb-4">
              Hear From Our Happy Customers
            </div>
            <h2 className="text-4xl font-bold text-saasi-darktext">
              Join Thousands Satisfied Users
            </h2>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Social Grid Graphic */}
            <div className="bg-saasi-dark rounded-[40px] p-12 relative overflow-hidden min-h-[400px] flex items-center justify-center">
               {/* Abstract Grid Lines */}
               <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white"></div>
                 <div className="absolute top-0 left-1/2 h-full w-[1px] bg-white"></div>
               </div>

               {/* Central Hub */}
               <div className="relative z-10 flex flex-col items-center gap-8 w-full">
                  <div className="flex justify-between w-full max-w-sm px-4">
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600"><Facebook size={24} /></div>
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-600"><Dribbble size={24} /></div>
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-700"><Linkedin size={24} /></div>
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-pink-500"><Dribbble size={24} /></div>
                  </div>

                  {/* Center Logo */}
                  <div className="w-24 h-24 bg-saasi-lime rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(99,255,72,0.4)]">
                     <div className="grid grid-cols-2 gap-1">
                       <div className="w-3 h-3 bg-saasi-dark rounded-full"></div>
                       <div className="w-3 h-3 bg-saasi-dark rounded-full"></div>
                       <div className="w-3 h-3 bg-saasi-dark rounded-full"></div>
                       <div className="w-3 h-3 bg-saasi-dark rounded-full"></div>
                     </div>
                  </div>

                  <div className="flex justify-between w-full max-w-sm px-4">
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-pink-600"><Instagram size={24} /></div>
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-600">Up</div>
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-500"><Youtube size={24} /></div>
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-500"><Github size={24} /></div>
                  </div>
               </div>
            </div>

            {/* Right: Testimonial Card */}
            <div className="flex gap-6 items-start">
               <div className="bg-white p-8 rounded-[32px] shadow-soft flex-1 relative">
                  <div className="flex text-orange-400 gap-1 mb-6">
                    {'★★★★★'.split('').map((s,i) => <span key={i} className="text-xl">{s}</span>)}
                  </div>
                  
                  <p className="text-saasi-gray leading-relaxed mb-8 italic relative z-10">
                    "I've tried many video conferencing tools, but video SassiConnect is by far the best. Then video quality is crisp, even with multiple participants, and the sound is crystal clear. Whether I'm having quick call friend"
                  </p>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                     <div className="flex items-center gap-4">
                        <img src="https://picsum.photos/100/100?random=30" className="w-12 h-12 rounded-full object-cover" alt="User" />
                        <div>
                           <h4 className="font-bold text-saasi-darktext">Sheldon Jackson</h4>
                           <p className="text-xs text-saasi-gray">Shop Store Owner</p>
                        </div>
                     </div>
                     <div className="font-bold flex items-center gap-2 text-saasi-darktext">
                        <span className="text-green-600 text-xl font-black">⚡</span> FeatherDev
                     </div>
                  </div>

                  {/* Quote decoration */}
                  <span className="absolute top-8 right-8 text-6xl text-gray-100 font-serif leading-none -z-0">”</span>
               </div>

               {/* Stacked avatars */}
               <div className="flex flex-col gap-3 pt-8 hidden sm:flex">
                  {[1, 2, 3].map((i) => (
                    <img key={i} src={`https://picsum.photos/100/100?random=${30+i}`} className="w-12 h-12 rounded-full border-2 border-white shadow-md object-cover" />
                  ))}
               </div>
            </div>

         </div>
      </div>
    </section>
  );
};

export default Testimonials;