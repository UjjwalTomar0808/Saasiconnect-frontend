import React from 'react';
import { ArrowUpRight, User, MessageCircle } from 'lucide-react';

const articles = [
  {
    date: { day: '13', month: 'MAR', year: '2025' },
    image: 'https://picsum.photos/600/400?random=40',
    author: 'RHONDA RHODES',
    comments: '3 COMMENT',
    title: 'How Businesses Can Benefit From HD Video Call/Message Best Up Quality'
  },
  {
    date: { day: '13', month: 'MAR', year: '2025' },
    image: 'https://picsum.photos/600/400?random=41',
    author: 'RHONDA RHODES',
    comments: '3 COMMENT',
    title: 'Best Tools For Virtual Meeting Online Team Collaboration Tech-Driven Communication'
  }
];

const Blog: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-saasi-offwhite border border-gray-200 text-saasi-darktext text-xs font-semibold mb-4">
            Insights Updates From Our Experts
          </div>
          <h2 className="text-4xl font-bold text-saasi-darktext">
            Stay Ahead Our Latest Articles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((post, idx) => (
            <div key={idx} className="bg-white rounded-[32px] p-4 shadow-soft border border-gray-100 group">
               <div className="relative rounded-[24px] overflow-hidden aspect-[16/10] mb-6">
                 <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                 
                 {/* Date Badge */}
                 <div className="absolute top-4 left-4 bg-saasi-lime text-saasi-dark rounded-xl px-3 py-2 text-center font-bold shadow-lg">
                    <div className="text-xl leading-none">{post.date.day}</div>
                    <div className="text-[10px] uppercase">{post.date.month}</div>
                 </div>
                 <div className="absolute top-20 left-4 bg-white text-saasi-dark rounded-lg px-2 py-1 text-[10px] font-bold shadow-md">
                    {post.date.year}
                 </div>
               </div>

               <div className="px-4 pb-4">
                 <div className="flex items-center gap-6 text-xs text-gray-500 font-semibold mb-4 uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                       <User size={14} /> {post.author}
                    </div>
                    <div className="flex items-center gap-2">
                       <MessageCircle size={14} /> {post.comments}
                    </div>
                 </div>

                 <h3 className="text-2xl font-bold text-saasi-darktext mb-6 line-clamp-2 leading-tight">
                   {post.title}
                 </h3>

                 <button className="flex items-center gap-2 bg-saasi-lime hover:bg-green-400 text-saasi-dark font-bold px-6 py-3 rounded-full text-sm transition-all hover:pl-8">
                    READ MORE
                    <ArrowUpRight size={16} />
                 </button>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;