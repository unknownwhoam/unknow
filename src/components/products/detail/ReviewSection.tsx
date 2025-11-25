'use client';

import React from 'react';
import { Card, CardBody, Chip } from '@heroui/react';
import { Star, TrendingUp, Award, CheckCircle2 } from 'lucide-react';

export const ReviewSection = () => (
  <div className="space-y-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
    <div className="relative w-full h-96 rounded-3xl overflow-hidden border-2 border-slate-800 group shadow-2xl">
      <img
        src="/api/placeholder/1200/400"
        alt="Review Hero"
        className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-purple-900/60 to-pink-900/60" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-purple-600/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-pink-600/30 rounded-full blur-3xl animate-float-slow"></div>
      </div>
      <div className="absolute inset-0 flex flex-col gap-4 items-center justify-center text-center px-6" dir="rtl">
        <Chip className="bg-purple-600/20 border border-purple-500/50 text-purple-300 font-medium" radius="full">
          دیدگاه منتقدین
        </Chip>
        <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400">
          دروازه ورود به دنیای بهره‌وری نامحدود
        </h2>
        <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">
          Trae AI با تلفیق هوش مصنوعی و تجربه کاربری مینیمال؛ پروژه‌های خلاق شما را در چند ثانیه به نتیجه می‌رساند.
        </p>
        <div className="flex items-center gap-4 mt-4">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={28} 
              className="fill-yellow-400 text-yellow-400 animate-pulse" 
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    </div>

    <Card className="border border-slate-800 bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-3xl shadow-2xl">
      <CardBody className="p-8 lg:p-12 space-y-8" dir="rtl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-1.5 h-12 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
          <h2 className="text-3xl lg:text-4xl font-black text-white">
            تجربه کار با Trae AI از نگاه کاربران حرفه‌ای
          </h2>
        </div>
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            اگر تیم شما به دنبال <span className="text-purple-400 font-bold">سرعت بیشتر</span> است، 
            Trae AI در کمتر از چند دقیقه محتوای کامل، تحلیل دقیق و برنامه عملیاتی ارائه می‌دهد.
          </p>
          <p>
            با ترکیب الگوریتم‌های یادگیری عمیق و قالب‌های آماده، می‌توانید خروجی‌هایی 
            <span className="text-pink-400 font-bold"> دقیق و سازگار</span> با هویت برند تولید کنید.
          </p>
          <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 mt-6 rounded-3xl shadow-xl shadow-purple-500/10">
            <CardBody className="p-6">
              <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={22} className="text-purple-400" />
                سناریوی تیم بازاریابی
              </h4>
              <p className="text-gray-300 leading-relaxed">
                فقط با چند دستور ساده، کمپین کامل، کپشن شبکه اجتماعی و تحلیل عملکرد رقیب تولید می‌شود؛ 
                بدون نیاز به ابزارهای متعدد.
              </p>
            </CardBody>
          </Card>
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Award size={24} className="text-yellow-400" />
              خلاصه مزایا
            </h3>
            <div className="grid gap-4">
              {[
                'خروجی سریع و هماهنگ برای تمام کانال‌های محتوا',
                'اتوماسیون فرایندهای تیمی با تمرکز بر امنیت داده',
                'پشتیبانی فارسی و انگلیسی برای تیم‌های بین‌المللی',
                'آموزش تعاملی درون برنامه برای اعضای جدید'
              ].map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-5 bg-slate-800/30 hover:bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-all group shadow-lg hover:shadow-green-500/10"
                >
                  <CheckCircle2 size={20} className="text-green-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-300 group-hover:text-white transition-colors">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  </div>
);

