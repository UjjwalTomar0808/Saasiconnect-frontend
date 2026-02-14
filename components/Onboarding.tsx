import React from 'react';
import { User, MessageSquare, Video, Headset } from 'lucide-react';

const steps = [
  { id: 1, label: 'Create Your Profile', icon: User, active: false },
  { id: 2, label: 'Smart Conversation', icon: MessageSquare, active: false },
  { id: 3, label: 'Make Video Calls', icon: Video, active: true },
  { id: 4, label: 'Anytime Connected', icon: Headset, active: false },
];

const Onboarding: React.FC = () => {
  return (
    <section className="bg-saasi-offwhite py-20 border-t border-gray-100">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[45%] left-0 w-full h-[2px] bg-gray-200 -z-0"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-0 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center group cursor-default">
                <div className={`mb-4 px-3 py-1 rounded-full text-xs font-semibold ${step.active ? 'bg-saasi-dark text-white' : 'bg-gray-200 text-gray-500'}`}>
                  Step {step.id}
                </div>
                
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${step.active ? 'bg-saasi-lime scale-110 shadow-xl shadow-green-200' : 'bg-gray-200 text-gray-400 group-hover:bg-gray-300'}`}>
                  <step.icon size={32} className={step.active ? 'text-saasi-dark' : 'text-gray-500'} />
                </div>
                
                <h3 className="mt-6 text-lg font-bold text-saasi-darktext text-center">
                  {step.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Onboarding;