'use client';

import React, { useState } from 'react';
import { Card, CardBody, Chip, Button } from '@heroui/react';
import { ShoppingCart, Share2, Plus, Minus, Clock, Package, Shield, MessageCircle, Zap, DollarSign, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const PurchaseBox = () => {
  const [quantity, setQuantity] = useState(1);
  const [duration, setDuration] = useState('');
  const [type, setType] = useState('');

  return (
    <div className="lg:sticky lg:top-24 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20 backdrop-blur-xl overflow-hidden rounded-3xl">
        <CardBody className="p-8 space-y-6" dir="rtl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-ping absolute"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full relative"></div>
              </div>
              <span className="text-sm text-gray-300 font-medium">آماده ارسال</span>
            </div>
            <Chip
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold border-0 shadow-lg animate-pulse"
              size="sm"
              radius="full"
              startContent={<Zap size={12} className="fill-white" />}
            >
              تحویل آنی
            </Chip>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-3xl blur-xl"></div>
            <div className="relative flex items-end justify-between border-2 border-purple-500/30 rounded-3xl p-6 bg-slate-800/50 backdrop-blur-sm">
              <div>
                <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                  <DollarSign size={14} className="text-purple-400" />
                  شروع قیمت
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400">
                    ۱,۹۶۴,۰۰۰
                  </p>
                  <span className="text-sm font-medium text-gray-400">تومان</span>
                </div>
              </div>
              <Chip 
                variant="flat" 
                radius="full"
                className="bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-emerald-300 border border-emerald-500/30 font-bold"
                startContent={<Award size={14} className="text-emerald-400" />}
              >
                ۲۵ امتیاز
              </Chip>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm text-gray-300 font-medium flex items-center gap-2">
              <Clock size={18} className="text-purple-400" />
              مدت زمان اشتراک
            </label>
            <select 
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-slate-800/80 border-2 border-slate-700 text-white focus:border-purple-500 focus:outline-none transition-all hover:border-slate-600 shadow-lg"
            >
              <option value="" className="text-slate-900">یک گزینه را انتخاب کنید</option>
              <option value="1" className="text-slate-900">۱ ماهه</option>
              <option value="3" className="text-slate-900">۳ ماهه - ۱۰٪ تخفیف</option>
              <option value="6" className="text-slate-900">۶ ماهه - ۱۵٪ تخفیف</option>
              <option value="12" className="text-slate-900">۱۲ ماهه - ۲۵٪ تخفیف</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm text-gray-300 font-medium flex items-center gap-2">
              <Package size={18} className="text-pink-400" />
              نوع اشتراک
            </label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-slate-800/80 border-2 border-slate-700 text-white focus:border-purple-500 focus:outline-none transition-all hover:border-slate-600 shadow-lg"
            >
              <option value="" className="text-slate-900">یک گزینه را انتخاب کنید</option>
              <option value="basic" className="text-slate-900">پایه</option>
              <option value="pro" className="text-slate-900">حرفه‌ای - محبوب</option>
              <option value="enterprise" className="text-slate-900">سازمانی</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm text-gray-300 font-medium">تعداد</label>
            <div className="flex items-center justify-between bg-slate-800/50 border-2 border-slate-700 rounded-2xl p-5 shadow-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-900/60 border border-slate-700 hover:border-purple-500 hover:scale-110 transition-all shadow-lg"
              >
                <Minus size={20} className="text-white" />
              </button>
              <div className="text-center">
                <span className="text-3xl font-black text-white">{quantity}</span>
                <p className="text-xs text-gray-500">عدد</p>
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-900/60 border border-slate-700 hover:border-pink-500 hover:scale-110 transition-all shadow-lg"
              >
                <Plus size={20} className="text-white" />
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <Button
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] text-white font-black py-7 text-lg shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 transition-all animate-gradient"
              size="lg"
              radius="full"
              startContent={<ShoppingCart size={22} />}
            >
              افزودن به سبد خرید
            </Button>
            <Button
              variant="bordered"
              className="w-full border-2 border-slate-700 hover:border-purple-500 text-gray-300 hover:text-white hover:bg-slate-800/50 transition-all"
              radius="full"
              startContent={<Share2 size={20} />}
            >
              اشتراک گذاری
            </Button>
          </div>
        </CardBody>
      </Card>

      <Card className="bg-gradient-to-r from-emerald-900/20 to-green-900/20 border border-emerald-500/30 backdrop-blur-xl hover:scale-105 transition-all cursor-pointer rounded-2xl shadow-lg hover:shadow-emerald-500/20">
        <CardBody className="p-5" dir="rtl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Shield size={22} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">گارانتی اصالت محصول</p>
              <p className="text-xs text-emerald-300">بازگشت وجه تا ۷ روز</p>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-500/30 backdrop-blur-xl hover:scale-105 transition-all cursor-pointer rounded-2xl shadow-lg hover:shadow-blue-500/20">
        <CardBody className="p-5" dir="rtl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Clock size={22} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">قیمت بهتر پیدا کردید؟</p>
              <p className="text-xs text-blue-300">به ما اطلاع دهید</p>
            </div>
          </div>
        </CardBody>
      </Card>

      <Link href="/support">
        <Card className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30 backdrop-blur-xl hover:scale-105 hover:border-purple-500/50 transition-all cursor-pointer group rounded-2xl shadow-lg hover:shadow-purple-500/20">
          <CardBody className="p-5" dir="rtl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">نیاز به راهنمایی؟</p>
                  <p className="text-xs text-purple-300">پشتیبانی ۲۴/۷</p>
                </div>
              </div>
              <ExternalLink size={18} className="text-purple-400 group-hover:translate-x-[-4px] transition-transform" />
            </div>
          </CardBody>
        </Card>
      </Link>
    </div>
  );
};

