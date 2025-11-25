// components/PlayStationAccounts.tsx
'use client';

import React from 'react';
import { Button, Card, CardBody, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { ChevronLeft, ChevronDown, Sparkles, TrendingUp } from 'lucide-react';
import Link from 'next/link';

interface PlayStationAccount {
  id: number;
  title: string;
  option: string;
  price: string;
  discount: string;
  type: string;
  color: string;
}

const LandingPlayStationAccounts = () => {
  const playstationAccounts: PlayStationAccount[] = [
    {
      id: 1,
      title: 'اشتراک پلی استیشن پلاس Essential',
      option: 'یک گزینه را انتخاب کنید',
      price: '۱,۷۴۵,۰۰۰',
      discount: '-۵٪',
      type: 'Essential',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      id: 2,
      title: 'اشتراک پلی استیشن پلاس اکسترا',
      option: 'یک گزینه را انتخاب کنید',
      price: '۱,۸۸۰,۰۰۰',
      discount: '-۵٪',
      type: 'Extra',
      color: 'from-purple-600 to-pink-600'
    },
    {
      id: 3,
      title: 'اشتراک پلی استیشن Premium',
      option: 'یک گزینه را انتخاب کنید',
      price: '۱,۷۹۵,۰۰۰',
      discount: '-۵٪',
      type: 'Premium',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 4,
      title: 'اشتراک پلی استیشن Premium',
      option: 'یک گزینه را انتخاب کنید',
      price: '۱,۷۹۵,۰۰۰',
      discount: '-۵٪',
      type: 'Premium',
      color: 'from-yellow-500 to-orange-500'
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-blue-600/10 backdrop-blur-sm border border-blue-500/20 rounded-full px-4 py-2 mb-6">
            <Sparkles size={16} className="text-blue-400" />
            <span className="text-sm text-blue-300 font-medium">محبوب‌ترین اشتراک‌ها</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-purple-400 to-pink-400 mb-4">
            اکانت قانونی پلی استیشن
          </h2>
          
          <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
            اشتراک‌های اورجینال پلی استیشن با بهترین قیمت و تحویل آنی
          </p>

          <Link href='/products'>
            <Button
              variant="light"
              className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-105"
              endContent={<ChevronLeft size={20} className="group-hover:translate-x-1 transition-transform" />}
            >
              مشاهده همه اشتراک‌ها
            </Button>
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {playstationAccounts.map((account, index) => (
            <div
              key={account.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card 
                className="group bg-slate-900/50 backdrop-blur-sm rounded-3xl border border-slate-800/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden"
                isPressable
              >
                <Link href='/products/1'>
                  <CardBody className="p-0">
                    {/* Card Header with PS Logo */}
                    <div className={`relative h-56 bg-gradient-to-br ${account.color} overflow-hidden`}>
                      {/* Animated Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:24px_24px] animate-pulse"></div>
                      </div>

                      {/* Floating Shapes */}
                      <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl animate-float-slow"></div>
                      <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>

                      {/* Discount Badge */}
                      {account.discount && (
                        <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg animate-bounce-slow backdrop-blur-sm">
                          {account.discount}
                        </div>
                      )}

                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* PS Logo & Type */}
                      <div className="relative h-full flex flex-col items-center justify-center text-center p-6">
                        <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                          <div className="text-white text-6xl font-black mb-2 drop-shadow-2xl">
                            PS<span className="text-yellow-400">+</span>
                          </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                          <p className="text-white text-xl font-bold tracking-wider">{account.type}</p>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6" dir="rtl">
                      <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                        {account.title}
                      </h3>
                      
                      {/* Duration Dropdown */}
                      <Dropdown>
                        <DropdownTrigger>
                          <Button 
                            variant="flat"
                            className="w-full bg-slate-800/80 hover:bg-slate-800 text-gray-300 justify-between mb-4 h-12 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-all duration-300"
                            endContent={<ChevronDown size={18} className="text-gray-500" />}
                          >
                            {account.option}
                          </Button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="Duration options" className="w-full">
                          <DropdownItem key="1month">۱ ماهه</DropdownItem>
                          <DropdownItem key="3month">۳ ماهه</DropdownItem>
                          <DropdownItem key="12month">۱۲ ماهه</DropdownItem>
                        </DropdownMenu>
                      </Dropdown>

                      {/* Price */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">قیمت</p>
                          <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-purple-400">
                            {account.price} <span className="text-lg">تومان</span>
                          </p>
                        </div>
                        <div className="bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-2">
                          <TrendingUp size={20} className="text-green-400" />
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Link>
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-gray-400 mb-4">آیا به راهنمایی نیاز دارید؟</p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold px-8 shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300"
            radius="full"
          >
            مشاوره رایگان
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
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

export default LandingPlayStationAccounts;