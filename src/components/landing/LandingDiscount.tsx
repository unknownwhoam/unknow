// components/DiscountSection.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Button, Card, CardBody, Chip } from '@heroui/react';
import { ChevronDown, Clock, Zap, TrendingUp, Flame } from 'lucide-react';
import Link from 'next/link';

interface DiscountItem {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  discount: string;
  badge?: string;
  badgeColor?: string;
  icon: string;
  bgGradient: string;
}

const LandingDiscount = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 43,
    seconds: 17
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const discountItems: DiscountItem[] = [
    {
      id: 1,
      title: 'Duolingo MAX',
      subtitle: 'اشتراک دولینگو مکس ۱ماهه',
      price: '۲۴۹,۰۰۰',
      originalPrice: '۳۵۰,۰۰۰',
      discount: '۲۵',
      badge: 'پرفروش',
      badgeColor: 'from-yellow-500 to-orange-500',
      icon: '🦉',
      bgGradient: 'from-purple-600 via-purple-700 to-blue-600'
    },
    {
      id: 2,
      title: 'PS PLUS',
      subtitle: 'اشتراک PS Plus استرالیا ۱۲ ماهه',
      price: '۳۵۰,۰۰۰',
      discount: '۱۵',
      badge: 'پیشنهاد ویژه',
      badgeColor: 'from-green-500 to-emerald-500',
      icon: '🎮',
      bgGradient: 'from-yellow-500 via-orange-500 to-red-500'
    },
    {
      id: 3,
      title: 'BATTLEFIELD 6',
      subtitle: 'خرید بازی بتلفیلد ۶ دلاکس - پلی استیشن',
      price: '۱,۲۰۰,۰۰۰',
      originalPrice: '۱,۵۰۰,۰۰۰',
      discount: '۲۰',
      badge: 'جدید',
      badgeColor: 'from-blue-500 to-cyan-500',
      icon: '⚔️',
      bgGradient: 'from-red-600 via-orange-600 to-yellow-500'
    },
    {
      id: 4,
      title: 'BATTLEFIELD 6',
      subtitle: 'خرید بازی بتلفیلد ۶ دلاکس - پلی استیشن',
      price: '۱,۲۰۰,۰۰۰',
      originalPrice: '۱,۵۰۰,۰۰۰',
      discount: '۲۰',
      badge: 'جدید',
      badgeColor: 'from-blue-500 to-cyan-500',
      icon: '⚔️',
      bgGradient: 'from-red-600 via-orange-600 to-yellow-500'
    },
  ];

  const formatNumber = (num: number) => {
    return num.toString().padStart(2, '0');
  };

  const convertToPersian = (num: string) => {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.split('').map(digit => persianNumbers[parseInt(digit)] || digit).join('');
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-red-600/10 backdrop-blur-sm border border-red-500/20 rounded-full px-4 py-2 mb-6">
            <Flame size={16} className="text-red-400 animate-pulse" />
            <span className="text-sm text-red-300 font-medium">فروش ویژه محدود</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-red-400 via-orange-400 to-yellow-400 mb-4 animate-gradient bg-[length:200%_auto]">
            تــخفیفات لــــحظه ای
          </h2>
          
          <p className="text-gray-400 text-lg mb-8">
            زمان باقی مانده تا پایان تخفیف
          </p>
          
          {/* Enhanced Countdown Timer */}
          <div className="flex gap-4 justify-center flex-wrap">
            {[
              { value: timeLeft.days, label: 'روز' },
              { value: timeLeft.hours, label: 'ساعت' },
              { value: timeLeft.minutes, label: 'دقیقه' },
              { value: timeLeft.seconds, label: 'ثانیه' }
            ].map((time, index) => (
              <div 
                key={index}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                
                {/* Timer Box */}
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border-2 border-red-500/30 rounded-2xl p-5 min-w-[90px] hover:border-red-400/50 transition-all duration-300 hover:scale-105">
                  {/* Corner Decorations */}
                  <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-red-500/50 rounded-tl"></div>
                  <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-red-500/50 rounded-br"></div>
                  
                  {/* Clock Icon */}
                  <Clock size={16} className="absolute top-2 right-2 text-red-400/50" />
                  
                  {/* Number */}
                  <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-red-400 to-orange-400 mb-1">
                    {convertToPersian(formatNumber(time.value))}
                  </p>
                  
                  {/* Label */}
                  <p className="text-xs text-gray-400 font-medium tracking-wide">
                    {time.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Discount Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {discountItems.map((item, index) => (
            <div
              key={item.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <Card 
                className="group w-full bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-red-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-red-500/20 hover:-translate-y-2 rounded-3xl overflow-hidden"
                isPressable
              >
                <Link href='/products/1'>
                  <CardBody className="p-0">
                    {/* Card Header */}
                    <div className={`relative h-56 bg-gradient-to-br ${item.bgGradient} overflow-hidden`}>
                      {/* Animated Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:24px_24px] animate-pulse"></div>
                      </div>

                      {/* Floating Shapes */}
                      <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-white/10 rounded-full blur-2xl animate-float"></div>
                      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-float-slow"></div>

                      {/* Discount Badge */}
                      <div className="absolute top-4 right-4 z-20">
                        <div className="relative">
                          <div className="absolute inset-0 bg-red-500 blur-xl opacity-70 animate-pulse"></div>
                          <div className="relative bg-gradient-to-br from-red-500 to-red-600 text-white px-4 py-2 rounded-xl font-black shadow-2xl border-2 border-red-400/50 flex items-center gap-2">
                            <Zap size={16} className="fill-white" />
                            <span>{item.discount}٪ تخفیف</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Product Badge */}
                      {item.badge && (
                        <div className="absolute top-4 left-4 z-20">
                          <Chip
                            className={`bg-gradient-to-r ${item.badgeColor} text-white font-bold border-0 shadow-lg`}
                            size="sm"
                          >
                            {item.badge}
                          </Chip>
                        </div>
                      )}

                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* Product Icon */}
                      <div className="relative h-full flex items-center justify-center">
                        <div className="text-8xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 drop-shadow-2xl">
                          {item.icon}
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6" dir="rtl">
                      <h3 className="text-xl font-black text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                        {item.subtitle}
                      </p>

                      {/* Price Section */}
                      <div className="flex items-end justify-between mb-4">
                        <div className="space-y-1">
                          {item.originalPrice && (
                            <p className="text-sm text-gray-500 line-through flex items-center gap-2">
                              {item.originalPrice} تومان
                            </p>
                          )}
                          <div className="flex items-baseline gap-2">
                            <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-l from-red-400 to-orange-400">
                              {item.price}
                            </p>
                            <span className="text-sm text-gray-400">تومان</span>
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-xl p-3">
                          <TrendingUp size={24} className="text-red-400" />
                        </div>
                      </div>

                      {/* CTA Button */}
                      <Button 
                        className="w-full bg-gradient-to-r from-red-600 via-orange-600 to-red-600 bg-[length:200%_auto] text-white font-bold h-12 hover:shadow-lg hover:shadow-red-500/50 animate-gradient"
                        radius="lg"
                        endContent={<Zap size={18} className="fill-white" />}
                      >
                        خرید سریع
                      </Button>
                    </div>
                  </CardBody>
                </Link>
              </Card>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Button
            size="lg"
            variant="bordered"
            className="border-2 border-red-600/50 bg-red-600/10 text-red-400 hover:bg-red-600/20 hover:border-red-500 hover:scale-105 font-bold px-8"
            endContent={<ChevronDown size={20} />}
            radius="full"
          >
            مشاهده بیشتر
          </Button>
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-8 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          <div className="w-8 h-2 bg-gradient-to-r from-red-600 to-orange-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-700 rounded-full hover:bg-gray-600 cursor-pointer transition-all"></div>
          <div className="w-2 h-2 bg-gray-700 rounded-full hover:bg-gray-600 cursor-pointer transition-all"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(-10px); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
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
          animation: float-slow 10s ease-in-out infinite;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default LandingDiscount;