// components/HeroSection.tsx
'use client';

import React from 'react';
import { Button, Card, CardBody, Chip } from '@heroui/react';
import { Zap, CreditCard, DollarSign, Star, Sparkles, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const LandingHero = () => {
  return (
    <section className="relative overflow-hidden py-20 min-h-screen flex items-center">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-r from-pink-600/30 to-purple-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Enhanced Content */}
          <div className="flex-1 text-center lg:text-right space-y-8" dir="rtl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 animate-fade-in">
              <Sparkles size={16} className="text-yellow-400 animate-spin-slow" />
              <span className="text-sm text-purple-300 font-medium">پلتفرم پیشرو خرید و فروش</span>
            </div>

            {/* Main Heading with gradient */}
            <h1 className="text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 mb-6 leading-tight animate-gradient bg-[length:200%_auto] animate-fade-in-up">
              از بــــازی تا پرداخــــت ارزی
            </h1>
            
            {/* Subheading with better spacing */}
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              با ما نه تنها می‌توانید از خرید بازی‌های مورد علاقه‌تان لذت ببرید، بلکه با{' '}
              <span className="text-purple-400 font-semibold">امنیت و اعتماد کامل</span>
              ، معاملات مالی خود را نیز انجام دهید.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-4 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="text-3xl font-bold text-white mb-1">+۱۰۰۰</div>
                <div className="text-sm text-gray-400">مشتری راضی</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-4 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="text-3xl font-bold text-white mb-1">۲۴/۷</div>
                <div className="text-sm text-gray-400">پشتیبانی آنلاین</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-4 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="text-3xl font-bold text-white mb-1">۱۰۰٪</div>
                <div className="text-sm text-gray-400">امنیت تراکنش</div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] text-white font-bold px-8 shadow-lg shadow-purple-600/50 hover:shadow-purple-600/70 hover:scale-105 transition-all duration-300 animate-gradient"
                endContent={<Zap size={20} className="animate-pulse" />}
                radius="full"
              >
                شروع خرید
              </Button>
              <Link href='/products'>
                <Button
                  size="lg"
                  variant="bordered"
                  className="border-2 border-purple-500/50 bg-purple-600/10 backdrop-blur-sm text-purple-300 hover:bg-purple-600/20 hover:border-purple-400 hover:scale-105 transition-all duration-300"
                  radius="full"
                  endContent={<TrendingUp size={18} />}
                >
                  مشاهده محصولات
                </Button>
              </Link>
            </div>
          </div>

          {/* Enhanced Hero Cards with Advanced Animations */}
          <div className="flex-1 relative">
            <div className="relative w-full h-[500px] flex items-center justify-center">
              {/* Glow effect behind cards */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse"></div>
              
              {/* Container */}
              <div className="relative flex items-center justify-center gap-6">
                {/* Money Card (Green) - Left - Enhanced */}
                <div className="transform animate-float-slow hover:animate-none transition-all duration-500 hover:scale-110 z-10 group">
                  <div className="relative">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    
                    {/* Card */}
                    <div className="relative w-36 h-36 bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 rounded-2xl flex flex-col items-center justify-center shadow-2xl border-2 border-green-400/50 backdrop-blur-sm overflow-hidden">
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      
                      <DollarSign size={56} className="text-white mb-2 relative z-10 animate-bounce-slow" />
                      <span className="text-white text-sm font-bold relative z-10">پرداخت امن</span>
                    </div>
                  </div>
                </div>

                {/* Star Badge (Yellow/Orange) - Center - Enhanced */}
                <div className="transform animate-float hover:animate-none transition-all duration-500 hover:scale-110 z-20 group" style={{ animationDelay: '0.5s' }}>
                  <div className="relative">
                    {/* Rotating ring */}
                    <div className="absolute inset-0 rounded-full border-4 border-yellow-400/30 animate-spin-slow"></div>
                    
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-300 animate-pulse"></div>
                    
                    {/* Badge */}
                    <div className="relative w-28 h-28 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-yellow-400/50">
                      <Star size={42} className="text-white fill-white animate-pulse" />
                    </div>
                    
                    {/* Sparkle effects */}
                    <Sparkles size={16} className="absolute -top-2 -right-2 text-yellow-300 animate-ping" />
                    <Sparkles size={12} className="absolute -bottom-1 -left-1 text-orange-300 animate-ping" style={{ animationDelay: '0.5s' }} />
                  </div>
                </div>

                {/* Credit Card (Purple/Pink) - Right - Enhanced */}
                <div className="transform animate-float-reverse hover:animate-none transition-all duration-500 hover:scale-105 z-30 group" style={{ animationDelay: '1s' }}>
                  <div className="relative">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    
                    {/* Card */}
                    <Card className="relative w-80 h-48 bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 border-0 shadow-2xl overflow-hidden">
                      <Link href='/products/1'>
                        {/* Animated background pattern */}
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                        </div>
                        
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        
                        <CardBody className="p-6 text-white relative z-10">
                          <div className="flex justify-between items-start mb-8">
                            <Chip 
                              color="warning" 
                              variant="flat" 
                              size="sm"
                              className="animate-pulse"
                            >
                              PREMIUM
                            </Chip>
                            <CreditCard size={28} className="animate-pulse" />
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <p className="text-xs opacity-70 mb-1">شماره کارت</p>
                              <p className="font-mono text-lg tracking-wider">•••• •••• •••• 4532</p>
                            </div>
                            
                            <div className="flex justify-between items-end">
                              <div>
                                <p className="text-xs opacity-70 mb-1">تاریخ انقضا</p>
                                <p className="font-mono text-sm">12/25</p>
                              </div>
                              <div className="text-right">
                                <p className="text-xs opacity-70 mb-1">CVV</p>
                                <p className="font-mono text-sm">•••</p>
                              </div>
                            </div>
                          </div>
                        </CardBody>
                      </Link>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-30px) rotate(8deg); }
        }
        
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-25px) rotate(-10deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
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
          animation: float 15s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        
        .animate-float-reverse {
          animation: float-reverse 7s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-gradient {
          animation: gradient 8s ease infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default LandingHero;