// components/PremiumBuyAccounts.tsx
'use client';

import React from 'react';
import { Button, Card, CardBody, Chip } from '@heroui/react';
import { ChevronLeft, ChevronDown, Star, Sparkles, Crown, Zap } from 'lucide-react';
import Link from 'next/link';

interface PremiumAccount {
  id: number;
  title: string;
  price: string;
  discount?: string;
  rating?: number;
  logo: string;
  bgColor: string;
  icon: React.ReactNode;
}

const LandingBuyPremiumAccounts = () => {
  const premiumBuyAccounts: PremiumAccount[] = [
    {
      id: 1,
      title: 'اشتراک Spotify',
      price: '۲۴۸,۰۰۰',
      discount: '-۳۳٪',
      logo: 'Spotify',
      bgColor: 'from-green-500 via-green-600 to-emerald-600',
      icon: '🎵'
    },
    {
      id: 2,
      title: 'اشتراک SoundCloud Go+',
      price: '۱۸۳,۰۰۰',
      discount: '-۴۲٪',
      logo: 'SoundCloud',
      bgColor: 'from-orange-500 via-orange-600 to-red-500',
      icon: '🎧'
    },
    {
      id: 3,
      title: 'اشتراک یوتیوب پریمیوم',
      price: '۷۳۲,۰۰۰',
      discount: '-۱۷٪',
      logo: 'YouTube',
      bgColor: 'from-red-500 via-red-600 to-pink-600',
      icon: '▶️'
    },
    {
      id: 4,
      title: 'اشتراک Cursor AI قانونی',
      price: '۲,۵۸۹,۰۰۰',
      rating: 5,
      logo: 'Cursor',
      bgColor: 'from-purple-500 via-purple-600 to-indigo-600',
      icon: '⚡'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2 mb-6">
            <Crown size={16} className="text-yellow-400" />
            <span className="text-sm text-purple-300 font-medium">اشتراک‌های پریمیوم</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 mb-4">
            خرید اکانت پریمیوم
          </h2>
          
          <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
            دسترسی به بهترین سرویس‌های جهان با قیمت‌های استثنایی
          </p>

          <Link href='/products'>
            <Button
              variant="light"
              className="group text-gray-400 hover:text-white transition-all duration-300"
              endContent={<ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />}
            >
              مشاهده همه اشتراک‌ها
            </Button>
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {premiumBuyAccounts.map((account, index) => (
            <div
              key={account.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card 
                className="group bg-slate-900/50 w-full backdrop-blur-sm rounded-2xl border border-slate-800/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 overflow-hidden"
                isPressable
              >
                <Link href='/products/1'>
                  <CardBody className="p-0">
                    {/* Card Header */}
                    <div className={`relative h-44 bg-linear-to-br ${account.bgColor} overflow-hidden`}>
                      {/* Animated Grid Background */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                      </div>

                      {/* Discount Badge */}
                      {account.discount && (
                        <div className="absolute top-3 right-3 z-20">
                          <div className="relative">
                            <div className="absolute inset-0 bg-red-500 blur-lg opacity-50 animate-pulse"></div>
                            <div className="relative bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur-sm border border-red-400/50 flex items-center gap-1">
                              <Zap size={12} className="fill-white" />
                              {account.discount}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Rating Badge */}
                      {account.rating && (
                        <div className="absolute top-3 left-3 z-20 bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-lg px-2 py-1 flex items-center gap-1">
                          <Star size={12} className="fill-yellow-400 text-yellow-400" />
                          <span className="text-white text-xs font-bold">{account.rating}.۰</span>
                        </div>
                      )}

                      {/* Floating Particles */}
                      <div className="absolute top-1/4 right-1/4 w-12 h-12 bg-white/10 rounded-full blur-xl animate-float"></div>
                      <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-white/10 rounded-full blur-xl animate-float-slow"></div>

                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* Logo */}
                      <div className="relative h-full flex flex-col items-center justify-center p-6">
                        <div className="text-6xl mb-2 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                          {account.icon}
                        </div>
                        <div className="text-white text-2xl font-black tracking-wide drop-shadow-2xl">
                          {account.logo}
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5" dir="rtl">
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300 line-clamp-2">
                        {account.title}
                      </h3>
                      
                      {/* Duration Selector */}
                      <Button 
                        variant="flat"
                        className="w-full bg-slate-800/80 hover:bg-slate-800 text-gray-300 justify-between mb-3 h-11 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-all duration-300"
                        endContent={<ChevronDown size={16} className="text-gray-500" />}
                      >
                        <span className="text-sm">انتخاب مدت زمان</span>
                      </Button>

                      {/* Rating Stars */}
                      {account.rating ? (
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={14} 
                                className="fill-yellow-500 text-yellow-500 animate-pulse" 
                                style={{ animationDelay: `${i * 0.1}s` }}
                              />
                            ))}
                          </div>
                          <span className="text-gray-400 text-xs font-medium">عالی</span>
                        </div>
                      ) : null}

                      {/* Price */}
                      <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">قیمت نهایی</p>
                          <p className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400">
                            {account.price}
                          </p>
                        </div>
                        <Chip
                          size="sm"
                          className="bg-purple-500/20 text-purple-300 border border-purple-500/30"
                        >
                          تومان
                        </Chip>
                      </div>
                    </div>
                  </CardBody>
                </Link>
              </Card>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="w-8 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-700 rounded-full hover:bg-gray-600 cursor-pointer transition-all"></div>
          <div className="w-2 h-2 bg-gray-700 rounded-full hover:bg-gray-600 cursor-pointer transition-all"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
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
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default LandingBuyPremiumAccounts;