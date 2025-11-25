// components/Categories.tsx
'use client';

import React from 'react';
import { Gamepad2, Monitor, Target, Wind, Play } from 'lucide-react';

interface Category {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  bgGradient: string;
  count: string;
}

const LandingCategories = () => {
  const categories: Category[] = [
    {
      id: 1,
      title: 'ویندوز',
      subtitle: 'Windows',
      icon: <Monitor size={40} />,
      bgGradient: 'from-blue-500 via-blue-600 to-cyan-600',
      count: '+۱۵۰'
    },
    {
      id: 2,
      title: 'ایکس باکس',
      subtitle: 'XBox',
      icon: <Gamepad2 size={40} />,
      bgGradient: 'from-green-500 via-green-600 to-emerald-600',
      count: '+۲۰۰'
    },
    {
      id: 3,
      title: 'اوریجین',
      subtitle: 'Origin',
      icon: <Target size={40} />,
      bgGradient: 'from-orange-500 via-orange-600 to-red-500',
      count: '+۱۰۰'
    },
    {
      id: 4,
      title: 'استیم',
      subtitle: 'Steam',
      icon: <Wind size={40} />,
      bgGradient: 'from-slate-600 via-slate-700 to-slate-800',
      count: '+۳۰۰'
    },
    {
      id: 5,
      title: 'پلی استیشن',
      subtitle: 'PlayStation',
      icon: <Play size={40} />,
      bgGradient: 'from-blue-600 via-indigo-600 to-purple-600',
      count: '+۲۵۰'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300 font-medium">پلتفرم‌های محبوب</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-purple-400 to-pink-400 mb-4">
            دسته بندی ها
          </h2>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            انتخاب پلتفرم مورد نظر خود و دسترسی به هزاران محصول متنوع
          </p>
        </div>

        {/* Categories Grid */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Category Card */}
              <div className="relative">
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 scale-90 group-hover:scale-100`}></div>
                
                {/* Main Card */}
                <div className="relative">
                  {/* Icon Container */}
                  <div className={`w-32 h-32 lg:w-40 lg:h-40 bg-gradient-to-br ${category.bgGradient} rounded-3xl flex flex-col items-center justify-center shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 border-4 border-slate-900 relative overflow-hidden`}>
                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse"></div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    
                    {/* Icon */}
                    <div className="relative z-10 text-white transform group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>

                    {/* Product Count Badge */}
                    <div className="absolute -top-2 -right-2 bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg border-2 border-slate-900 animate-bounce-slow z-20">
                      {category.count}
                    </div>

                    {/* Corner Decorations */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/30 rounded-tl-lg"></div>
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/30 rounded-br-lg"></div>
                  </div>

                  {/* Floating Ring */}
                  <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-20 scale-110 transition-all duration-500 -z-10`}></div>
                </div>
              </div>

              {/* Category Info */}
              <div className="text-center mt-4 space-y-1">
                <p className="text-white font-bold text-lg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-l from-blue-400 to-purple-400 transition-all duration-300">
                  {category.title}
                </p>
                <p className="text-gray-400 text-sm font-medium tracking-wide">
                  {category.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="inline-flex items-center gap-6 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl px-8 py-4">
            <div className="text-center">
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-purple-400">+۱۰۰۰</p>
              <p className="text-xs text-gray-400 mt-1">محصول متنوع</p>
            </div>
            <div className="w-px h-12 bg-slate-700"></div>
            <div className="text-center">
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400">۵+</p>
              <p className="text-xs text-gray-400 mt-1">پلتفرم محبوب</p>
            </div>
            <div className="w-px h-12 bg-slate-700"></div>
            <div className="text-center">
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-l from-pink-400 to-red-400">۲۴/۷</p>
              <p className="text-xs text-gray-400 mt-1">پشتیبانی آنلاین</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes fade-in-up {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default LandingCategories;