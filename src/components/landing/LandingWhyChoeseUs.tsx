// components/WhyChooseUs.tsx
'use client';

import React from 'react';
import { Card, CardBody } from '@heroui/react';
import { Shield, Clock, Zap, Award, TrendingUp, Users, Lock, Headphones } from 'lucide-react';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  stats?: string;
}

const LandingWhyChooseUs = () => {
  const features: Feature[] = [
    {
      icon: Shield,
      title: 'امنیت بالا',
      description: 'تمامی تراکنش‌ها با امنیت کامل و رمزنگاری پیشرفته انجام می‌شود',
      color: 'from-blue-500 to-cyan-500',
      stats: '۱۰۰٪ امن'
    },
    {
      icon: Headphones,
      title: 'پشتیبانی ۲۴/۷',
      description: 'تیم پشتیبانی ما در هر ساعت از شبانه‌روز آماده پاسخگویی به شماست',
      color: 'from-purple-500 to-pink-500',
      stats: 'همیشه آنلاین'
    },
    {
      icon: Zap,
      title: 'تحویل فوری',
      description: 'محصولات در کمترین زمان ممکن به صورت خودکار تحویل داده می‌شود',
      color: 'from-yellow-500 to-orange-500',
      stats: 'کمتر از ۵ دقیقه'
    },
    {
      icon: Award,
      title: 'تضمین کیفیت',
      description: 'همه محصولات با بهترین کیفیت و گارانتی بازگشت وجه ارائه می‌شوند',
      color: 'from-green-500 to-emerald-500',
      stats: 'گارانتی شده'
    }
  ];

  const stats = [
    { icon: Users, value: '+۱۰,۰۰۰', label: 'کاربر فعال', color: 'text-blue-400' },
    { icon: TrendingUp, value: '+۵۰,۰۰۰', label: 'تراکنش موفق', color: 'text-purple-400' },
    { icon: Award, value: '۴.۹/۵', label: 'رضایت مشتری', color: 'text-yellow-400' },
    { icon: Lock, value: '۱۰۰٪', label: 'امنیت تراکنش', color: 'text-green-400' }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600/10 to-blue-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-5 py-2.5 mb-6">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
            <span className="text-sm text-purple-300 font-medium">مزایای انتخاب ما</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-blue-400 to-cyan-400 mb-6 leading-tight">
            چرا آسا پلاس را انتخاب کنیم؟
          </h2>
          
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            ما با ارائه بهترین خدمات و بالاترین کیفیت، تجربه‌ای منحصر به فرد برای شما فراهم می‌کنیم
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16" dir="rtl">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card 
                className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-purple-500/50 transition-all duration-500 h-full rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2"
                isPressable
              >
                <CardBody className="p-8 text-center relative">
                  {/* Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  {/* Icon Container */}
                  <div className="relative mb-6">
                    {/* Outer Ring */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-75`}></div>
                    
                    {/* Icon Box */}
                    <div className={`relative w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border-4 border-slate-900`}>
                      {/* Animated Pattern */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:8px_8px] opacity-50 rounded-2xl"></div>
                      
                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl"></div>
                      
                      <feature.icon className="w-10 h-10 text-white relative z-10 drop-shadow-2xl" />
                    </div>

                    {/* Corner Decorations */}
                    <div className={`absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-purple-500/30 group-hover:border-purple-400/50 transition-colors duration-300`}></div>
                    <div className={`absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-purple-500/30 group-hover:border-purple-400/50 transition-colors duration-300`}></div>
                  </div>

                  {/* Stats Badge */}
                  {feature.stats && (
                    <div className={`absolute top-4 right-4 bg-gradient-to-r ${feature.color} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                      {feature.stats}
                    </div>
                  )}

                  {/* Content */}
                  <h3 className="text-2xl font-black text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-l from-purple-400 to-blue-400 transition-all duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {feature.description}
                  </p>

                  {/* Decorative Line */}
                  <div className="mt-6 h-1 w-16 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mx-auto group-hover:w-full group-hover:via-purple-400 transition-all duration-500"></div>
                </CardBody>
              </Card>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          {/* Stats Container */}
          <div className="bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:32px_32px] opacity-50"></div>
            
            {/* Floating Shapes */}
            <div className="absolute top-4 right-4 w-24 h-24 bg-purple-600/20 rounded-full blur-2xl animate-float"></div>
            <div className="absolute bottom-4 left-4 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl animate-float-slow"></div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10" dir="rtl">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center group cursor-pointer"
                >
                  {/* Icon */}
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex items-center justify-center group-hover:border-purple-500/50 group-hover:bg-slate-700/50 transition-all duration-300 group-hover:scale-110">
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                  </div>

                  {/* Value */}
                  <p className={`text-4xl lg:text-5xl font-black mb-2 ${stat.color} drop-shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {stat.value}
                  </p>

                  {/* Label */}
                  <p className="text-gray-400 font-medium group-hover:text-gray-300 transition-colors duration-300">
                    {stat.label}
                  </p>

                  {/* Decorative Line */}
                  <div className="mt-4 h-1 w-12 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mx-auto group-hover:w-full group-hover:via-purple-400/50 transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '0.7s' }} dir="rtl">
          <div className="inline-flex flex-col items-center gap-4 bg-gradient-to-r from-purple-900/30 via-blue-900/30 to-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
                <Zap className="w-6 h-6 text-white fill-white" />
              </div>
              <div className="text-right">
                <h3 className="text-2xl font-black text-white mb-1">آماده شروع هستید؟</h3>
                <p className="text-gray-400 text-sm">همین حالا به جمع کاربران راضی ما بپیوندید</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px);
          }
          50% { 
            transform: translateY(-20px) translateX(10px);
          }
        }
        
        @keyframes float-slow {
          0%, 100% { 
            transform: translateY(0px) translateX(0px);
          }
          50% { 
            transform: translateY(-30px) translateX(-15px);
          }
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
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default LandingWhyChooseUs;