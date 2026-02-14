import React from 'react';
import { MessageSquare, Video, Users, FileArchive, Clock, MonitorOff, ArrowUpRight } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Instant Messaging',
    desc: 'Experience fast, secure, and reliable messaging with SaasiConnect. Send texts images videos voice message.',
    number: '01',
    dark: false
  },
  {
    icon: Video,
    title: 'Audio/video calling',
    desc: 'Connect with anyone, anywhere, the with high-quality audio video calling On Enjoy smooth, lag conversation.',
    number: '02',
    dark: true // This one is dark
  },
  {
    icon: Users,
    title: 'Group Chatting',
    desc: 'Bring your conversations the life with SaasiConnect Groups Chatting best feature! Whether planning on team.',
    number: '03',
    dark: false
  },
  {
    icon: FileArchive,
    title: 'ZIP File Transfer',
    desc: 'Easily share large file SaasiConnect\'s ZIP File Transfer feature! Whether the yours sending important document.',
    number: '04',
    dark: false
  },
  {
    icon: Clock,
    title: 'Scheduled Messages',
    desc: 'Remote Screen Sharing feature! The Whether you\'re giving presentation, providing tech support working on.',
    number: '05',
    dark: false
  },
  {
    icon: MonitorOff,
    title: 'Offline Messaging',
    desc: 'Remote Screen Sharing feature! The Whether you\'re giving presentation, providing tech support working on.',
    number: '06',
    dark: false
  }
];

const FeaturesGrid: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-saasi-offwhite border border-gray-200 text-saasi-darktext text-xs font-semibold mb-4">
            Experience Seamless Communication
          </div>
          <h2 className="text-4xl font-bold text-saasi-darktext">
            Explore Our Powerful Features
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`rounded-[32px] p-8 relative flex flex-col justify-between h-full min-h-[340px] transition-transform hover:-translate-y-2 duration-300 ${feature.dark ? 'bg-saasi-dark text-white' : 'bg-white text-saasi-darktext shadow-soft border border-gray-50'}`}
            >
              {feature.dark && (
                <div className="absolute top-8 right-8 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <ArrowUpRight size={20} className="text-saasi-dark" />
                </div>
              )}
              
              <div>
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${feature.dark ? 'bg-saasi-lime text-saasi-dark' : 'bg-saasi-softgreen text-saasi-dark'}`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className={`text-sm leading-relaxed ${feature.dark ? 'text-gray-300' : 'text-gray-500'}`}>
                  {feature.desc}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4">
                 <div className={`h-[1px] w-12 ${feature.dark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                 <span className={`text-sm font-medium ${feature.dark ? 'text-gray-400' : 'text-gray-400'}`}>
                   {feature.number}
                 </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;