'use client';

import React, { useState } from 'react';
import { Card, CardBody, Chip, Divider } from '@heroui/react';
import { Heart, Share2, MessageCircle, Eye, Star, Users, Download, Sparkles, Zap, Shield, TrendingUp, Package, Award, CheckCircle2 } from 'lucide-react';

export const ProductInfo = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    '/api/placeholder/800/600',
    '/api/placeholder/800/600',
    '/api/placeholder/800/600',
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Badges */}
      <div className="flex flex-wrap gap-3" dir="rtl">
        <Chip 
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg animate-pulse" 
          radius="full"
          startContent={<Sparkles size={14} className="fill-white" />}
        >
          تاپ کارنامه
        </Chip>
        <Chip 
          className="bg-gradient-to-r from-emerald-500 to-green-500 text-white font-bold border-0 shadow-lg" 
          radius="full"
          startContent={<Shield size={14} />}
        >
          کالای اصل
        </Chip>
        <Chip 
          className="bg-slate-900/60 text-slate-100 border border-slate-700 hover:border-purple-500/50 transition-all" 
          radius="full"
          startContent={<Zap size={14} className="text-yellow-400" />}
        >
          دسترسی لحظه‌ای
        </Chip>
      </div>

      {/* Title Section */}
      <div dir="rtl" className="space-y-4">
        <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2">
          <Sparkles size={14} className="text-purple-400" />
          <span className="text-xs text-purple-300 font-medium">اشتراک ویژه</span>
        </div>
        
        <h1 className="text-4xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 leading-tight">
          خرید اشتراک Trae AI پریمیوم
        </h1>
      </div>

      {/* Image Gallery */}
      <Card className="group border border-slate-800 bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-3xl shadow-2xl">
        <CardBody className="p-0">
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50"></div>
            <img
              src={images[selectedImage]}
              alt="Product"
              className="w-full h-full object-cover p-8 opacity-90 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-pink-600/20 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            
            <div className="absolute top-6 right-6 flex flex-col gap-3">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-14 h-14 bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 hover:bg-slate-900 hover:border-pink-500/50 transition-all group/btn"
              >
                <Heart
                  size={22}
                  className={`transition-all ${
                    isFavorite 
                      ? 'fill-pink-500 text-pink-500 scale-125' 
                      : 'text-white group-hover/btn:text-pink-400'
                  }`}
                />
              </button>
              <button className="w-14 h-14 bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 hover:bg-slate-900 hover:border-purple-500/50 transition-all group/btn">
                <Share2 size={22} className="text-white group-hover/btn:text-purple-400 transition-colors" />
              </button>
              <button className="w-14 h-14 bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 hover:bg-slate-900 hover:border-blue-500/50 transition-all group/btn">
                <MessageCircle size={22} className="text-white group-hover/btn:text-blue-400 transition-colors" />
              </button>
            </div>

            <div className="absolute top-6 left-6 flex items-center gap-2 bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl px-4 py-3 shadow-lg">
              <Eye size={18} className="text-purple-400" />
              <span className="text-white text-sm font-bold">۱,۲۳۴</span>
              <span className="text-gray-400 text-xs">بازدید</span>
            </div>
          </div>

          <div className="flex gap-4 p-6 bg-slate-900/80">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all hover:scale-105 ${
                  selectedImage === index 
                    ? 'border-purple-500 shadow-lg shadow-purple-500/50 scale-105' 
                    : 'border-slate-700 hover:border-slate-600'
                }`}
              >
                <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                {selectedImage === index && (
                  <div className="absolute inset-0 bg-purple-500/20 backdrop-blur-sm"></div>
                )}
              </button>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Stats & Info */}
      <div className="flex flex-wrap items-center gap-6" dir="rtl">
        <div className="flex items-center gap-4 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
            <Star size={22} className="fill-white text-white" />
          </div>
          <div>
            <span className="text-2xl font-black text-white">۵.۰</span>
            <p className="text-xs text-gray-400">امتیاز کاربران</p>
          </div>
        </div>
        <Divider orientation="vertical" className="h-12 bg-slate-800" />
        <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105">
          <Users size={22} className="text-purple-400" />
          <span className="text-sm text-gray-300">اشتراک منعطف سابلیانه</span>
        </div>
        <Divider orientation="vertical" className="h-12 bg-slate-800" />
        <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105">
          <Download size={22} className="text-green-400" />
          <span className="text-sm text-gray-300">+۵۰۰ دانلود</span>
        </div>
      </div>

      {/* Description Card */}
      <Card className="border border-purple-500/30 bg-gradient-to-br from-purple-900/20 via-slate-900/50 to-pink-900/20 backdrop-blur-xl overflow-hidden group rounded-3xl shadow-2xl shadow-purple-500/10">
        <CardBody className="p-8" dir="rtl">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/20 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-600/20 rounded-full blur-3xl animate-float-slow"></div>
          </div>
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl font-black text-white flex items-center gap-3">
              <div className="w-1.5 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              چرا Trae AI بهترین انتخاب است؟
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                دستیار هوشمند شما برای تولید محتوا، تحلیل داده و اتوماسیون وظایف روزانه؛ 
                با <span className="text-purple-400 font-bold">فعال‌سازی آنی</span> و پشتیبانی ۲۴/۷.
              </p>
              <p>
                با Trae AI زمان بیشتری برای خلاقیت دارید، فرایندهای سخت را خودکار کنید و 
                به تیم خود ابزاری <span className="text-pink-400 font-bold">حرفه‌ای</span> هدیه دهید.
              </p>
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 mt-4">
                <p className="text-sm flex items-start gap-3">
                  <TrendingUp size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <span>
                    مناسب تیم‌های مارکتینگ، تولید محتوا و استارتاپ‌هایی که به دنبال 
                    <span className="text-white font-bold"> سرعت و دقت</span> هستند.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Key Benefits */}
      <Card className="border border-slate-800 bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-3xl shadow-2xl">
        <CardBody className="p-8 space-y-6" dir="rtl">
          <h3 className="text-2xl font-black text-white flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Award size={22} className="text-white" />
            </div>
            مزیت‌های کلیدی
          </h3>
          <div className="grid gap-4">
            {[
              { text: 'اتوماسیون پاسخ‌ها، زمان‌بندی و مدیریت وظایف روزانه', icon: Zap, color: 'from-yellow-500 to-orange-500' },
              { text: 'تولید محتوای سئو فرندلی برای شبکه‌های اجتماعی و وبلاگ', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
              { text: 'تحلیل داده‌های پیچیده و ارائه گزارش‌های کاربردی', icon: Package, color: 'from-blue-500 to-cyan-500' },
              { text: 'دسترسی مشترک تیمی با امنیت بالا و کنترل دسترسی', icon: Shield, color: 'from-purple-500 to-pink-500' }
            ].map((item, index) => (
              <div 
                key={index}
                className="group flex items-start gap-4 bg-slate-800/30 hover:bg-slate-800/50 border border-slate-700/50 hover:border-purple-500/50 rounded-2xl p-5 transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-purple-500/10 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                  <item.icon size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors">
                    {item.text}
                  </p>
                </div>
                <CheckCircle2 size={22} className="text-green-400 flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

