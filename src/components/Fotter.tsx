// components/Footer.tsx
'use client';

import React from 'react';
import { 
  Sparkles, 
  Headphones, 
  Instagram, 
  MessageCircle, 
  Send, 
  MapPin, 
  Mail, 
  Star,
  Phone,
  Clock,
  Shield,
  TrendingUp,
  Award,
  Heart,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { Button, Chip } from '@heroui/react';
import Link from 'next/link';

const Footer = () => {
  const services = [
    { label: 'نحوه ثبت سفارش', href: '#', icon: ChevronRight },
    { label: 'رویه ارسال سفارش', href: '#', icon: ChevronRight },
    { label: 'رویه‌های بازگرداندن کالا', href: '#', icon: ChevronRight },
    { label: 'پاسخ به پرسش‌های متداول', href: '#', icon: ChevronRight },
    { label: 'شرایط و قوانین', href: '#', icon: ChevronRight },
  ];

  const quickLinks = [
    { label: 'درباره ما', href: '#' },
    { label: 'تماس با ما', href: '#' },
    { label: 'فرصت‌های شغلی', href: '#' },
    { label: 'همکاری با ما', href: '#' },
  ];

  const socialLinks = [
    { 
      icon: Instagram, 
      label: 'اینستاگرام', 
      username: '@asa_plus',
      href: '#',
      color: 'from-purple-500 via-pink-500 to-orange-500'
    },
    { 
      icon: MessageCircle, 
      label: 'واتساپ', 
      username: '+98 933 752 6340',
      href: '#',
      color: 'from-green-500 to-green-600'
    },
    { 
      icon: Send, 
      label: 'تلگرام', 
      username: '@asaplus_support',
      href: '#',
      color: 'from-blue-500 to-blue-600'
    },
  ];

  const stats = [
    { icon: TrendingUp, value: '+۱۰K', label: 'کاربر فعال' },
    { icon: Award, value: '۴.۹', label: 'امتیاز مشتریان' },
    { icon: Shield, value: '۱۰۰٪', label: 'امنیت' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800 overflow-hidden">

       <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/5 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.01)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16" dir="rtl">
          {/* Company Info */}
          <div className="space-y-6">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 group cursor-pointer mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div>
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    AsaPlus
                  </span>
                  <p className="text-xs text-gray-500 mt-0.5">از بازی تا پرداخت</p>
                </div>
              </div>
            </Link>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-sm">
              آسا پلاس پلتفرم پیشرو در ارائه خدمات دیجیتال با بیش از ۱۰ هزار کاربر فعال. 
              ما با ارائه محصولات با کیفیت و پشتیبانی ۲۴ساعته، تجربه‌ای بی‌نظیر برای شما فراهم می‌کنیم.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:09337526340" className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-colors group">
                <div className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center group-hover:bg-purple-600/20 transition-all">
                  <Phone size={18} className="group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">پشتیبانی</p>
                  <p className="font-medium">۰۹۳۳۷۵۲۶۳۴۰</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">ساعت کاری</p>
                  <p className="font-medium">۲۴ ساعته، ۷ روز هفته</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              خدمات مشتریان
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href} 
                    className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-all duration-300 group"
                  >
                    <service.icon size={14} className="group-hover:translate-x-1 transition-transform text-purple-500" />
                    <span className="text-sm">{service.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Quick Links */}
            <div className="mt-8">
              <h4 className="text-sm font-bold text-white mb-3">دسترسی سریع</h4>
              <div className="flex flex-wrap gap-2">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="text-xs bg-slate-800/50 hover:bg-slate-800 text-gray-400 hover:text-white px-3 py-1.5 rounded-lg transition-all duration-300 border border-slate-700/50 hover:border-purple-500/50"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            </div>

          {/* Trust & Certifications */}
          <div>
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              اعتماد و امنیت
            </h3>
            
            {/* Trust Symbol */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 mb-6 hover:border-purple-500/50 transition-all duration-300 group">
              <div className="flex items-center justify-center mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Shield size={40} className="text-white" />
                  </div>
                </div>
              </div>
              <p className="text-center text-xs text-gray-400">نماد اعتماد الکترونیکی</p>
            </div>

            {/* Rating */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    className="fill-yellow-500 text-yellow-500 animate-pulse" 
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
              <p className="text-center text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-1">
                ۴.۹ از ۵
              </p>
              <p className="text-center text-xs text-gray-400">بر اساس +۵۰۰۰ نظر</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-slate-800/30 rounded-lg p-2 text-center hover:bg-slate-800/50 transition-all">
                  <stat.icon size={16} className="text-purple-400 mx-auto mb-1" />
                  <p className="text-xs font-bold text-white">{stat.value}</p>
                  <p className="text-[10px] text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              ما را دنبال کنید
            </h3>

            {/* Social Links */}
            <div className="space-y-3 mb-8">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="flex items-center gap-3 bg-slate-800/30 hover:bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 rounded-xl p-3 transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <social.icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{social.label}</p>
                    <p className="text-xs text-gray-400">{social.username}</p>
                  </div>
                  <ExternalLink size={14} className="text-gray-500 group-hover:text-purple-400 transition-colors" />
                </a>
              ))}
            </div>

            {/* Address */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-400">
                <div className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin size={18} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">آدرس دفتر</p>
                  <p className="text-sm leading-relaxed">تهران، پارک وی، کوچه عاکفزاده، پلاک ۴۸</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center">
                  <Mail size={18} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">ایمیل</p>
                  <a href="mailto:info@asaplus.shop" className="text-sm hover:text-purple-400 transition-colors">
                    info@asaplus.shop
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-12" dir="rtl">
          <div className="bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-purple-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center animate-pulse">
                  <Heart size={32} className="text-white fill-white" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-white mb-1">عضویت در خبرنامه</h4>
                  <p className="text-sm text-gray-400">از تخفیف‌های ویژه و محصولات جدید باخبر شوید</p>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
                radius="full"
                endContent={<Send size={18} />}
              >
                عضویت در خبرنامه
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6" dir="rtl">
            {/* Copyright */}
            <div className="text-center lg:text-right">
              <p className="text-gray-400 text-sm mb-2">
                تمامی حقوق این سایت متعلق به{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-bold">
                  آسا پلاس
                </span>
                {' '}می‌باشد.
              </p>
              <p className="text-gray-500 text-xs">
                © ۲۰۲۵ AsaPlus. All rights reserved.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-2">
              <Chip size="sm" className="bg-slate-800/50 text-gray-400 border border-slate-700/50">
                خرید امن
              </Chip>
              <Chip size="sm" className="bg-slate-800/50 text-gray-400 border border-slate-700/50">
                پشتیبانی ۲۴/۷
              </Chip>
              <Chip size="sm" className="bg-slate-800/50 text-gray-400 border border-slate-700/50">
                تحویل فوری
              </Chip>
              <Chip size="sm" className="bg-slate-800/50 text-gray-400 border border-slate-700/50">
                گارانتی بازگشت وجه
              </Chip>
            </div>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>ساخته شده با</span>
              <Heart size={16} className="text-pink-500 fill-pink-500 animate-pulse" />
              <span>توسط تیم آسا پلاس</span>
            </div>
          </div>
        </div>
        
        
      </div>
        

      
      
     
    </footer>
  )
}

export default Footer;