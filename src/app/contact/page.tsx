'use client';

import React, { useState } from 'react';
import { Card, CardBody, Button, Input, Textarea, Chip } from '@heroui/react';
import { MapPin, Mail, Phone, Clock, Facebook, Instagram, Send, MessageCircle, Sparkles, Shield, Zap, CheckCircle2, User, FileText, Twitter, Youtube } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'دفتر مرکزی',
      value: 'خیابان میرج: بهار شهر، ساختمان آکا، طبقه ۳، واحد ۵',
      link: '#',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Mail,
      title: 'ایمیل',
      value: 'info@shop.com • support@shop.com',
      link: 'mailto:info@shop.com',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Phone,
      title: 'شماره های تماس',
      value: '۰۹۱۲۴۴۲۶۸۶۱ • ۰۵۱۴۳۳۳۶۸۶۱',
      link: 'tel:09124426861',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Clock,
      title: 'ساعت پاسخگویی',
      value: 'شنبه تا پنج‌شنبه، ساعت ۹ صبح الی ۶ عصر',
      link: '#',
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'اینستاگرام', gradient: 'from-pink-500 via-purple-500 to-orange-500', link: '#' },
    { icon: Send, label: 'تلگرام', gradient: 'from-blue-400 to-blue-600', link: '#' },
    { icon: MessageCircle, label: 'واتساپ', gradient: 'from-green-400 to-green-600', link: '#' },
    { icon: Twitter, label: 'توییتر', gradient: 'from-blue-400 to-blue-500', link: '#' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.01)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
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

      <main className="relative mx-auto max-w-7xl px-4 py-16 space-y-16 z-10">
        <div className="text-center space-y-6 animate-fade-in-up" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2 mb-4">
            <Sparkles size={16} className="text-purple-400 animate-spin-slow" />
            <span className="text-sm text-purple-300 font-medium">ارتباط با ما</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 leading-tight animate-gradient bg-[length:200%_auto]">
            همیشه در دسترس شما
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            تیم ما آماده است تا به سوالات شما پاسخ دهد و بهترین تجربه خرید را برایتان فراهم کند
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6">
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle2 size={24} className="text-white" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-white">۲۴/۷</div>
                <div className="text-xs text-gray-400">پشتیبانی آنلاین</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <Zap size={24} className="text-white" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-white">&lt;۱۰ دقیقه</div>
                <div className="text-xs text-gray-400">زمان پاسخگویی</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <Shield size={24} className="text-white" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-white">۱۰۰٪</div>
                <div className="text-xs text-gray-400">رضایت مشتریان</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <Card className="border-2 border-purple-500/30 rounded-3xl bg-slate-900/50 backdrop-blur-xl shadow-2xl shadow-purple-500/20 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardBody className="p-8 text-center relative z-10" dir="rtl">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xl border-2 border-purple-400/50">
                    <MessageCircle className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400 mb-3">
                  آسا پلاس
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  خدمات دیجیتال پیشرو و فروشگاه آنلاین
                </p>
                <div className="mt-6 pt-6 border-t border-slate-800">
                  <Chip 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg"
                    startContent={<Sparkles size={14} className="fill-white" />}
                    radius="full"
                  >
                    تیم حرفه‌ای پشتیبانی
                  </Chip>
                </div>
              </CardBody>
            </Card>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  className="group border w-full border-slate-800 rounded-2xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:shadow-purple-500/20 hover:scale-102 animate-fade-in-up overflow-hidden"
                  style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                  isPressable={info.link !== '#'}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <CardBody className="p-5 relative z-10">
                    <div className="flex items-start gap-4" dir="rtl">
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                        <div className={`relative w-14 h-14 bg-gradient-to-br ${info.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                          <info.icon className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-purple-300 mb-2 flex items-center gap-2">
                          {info.title}
                          <Sparkles size={12} className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-sm text-slate-200 leading-relaxed">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>

            <Card className="border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl shadow-xl overflow-hidden">
              <CardBody className="p-6">
                <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2" dir="rtl">
                  <div className="w-1.5 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                  ما را دنبال کنید
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <button
                      key={index}
                      className={`group relative overflow-hidden flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-gradient-to-br ${social.gradient} hover:scale-105 transition-all shadow-lg hover:shadow-2xl animate-fade-in-up`}
                      style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                    >
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <social.icon className="w-7 h-7 text-white relative z-10 group-hover:scale-110 transition-transform" />
                      <span className="text-xs text-white font-bold relative z-10">
                        {social.label}
                      </span>
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <Card className="border-2 border-purple-500/30 rounded-3xl bg-slate-900/50 backdrop-blur-xl shadow-2xl shadow-purple-500/20 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5"></div>
              <CardBody className="p-8 lg:p-10 space-y-8 relative z-10" dir="rtl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
                      <div className="w-1.5 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                      ارسال پیام
                    </h2>
                    <p className="text-gray-400 text-sm">فرم زیر را تکمیل کنید تا در اسرع وقت پاسخ دهیم</p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
                      <Send size={32} className="text-white" />
                    </div>
                  </div>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-200 flex items-center gap-2">
                        <User size={16} className="text-purple-400" />
                        نام و نام خانوادگی
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                        <Input
                          placeholder="نام کامل خود را وارد کنید"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          classNames={{
                            input: "text-white font-medium",
                            inputWrapper: "relative h-14 bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg transition-all"
                          }}
                          size="lg"
                          radius="lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-200 flex items-center gap-2">
                        <Mail size={16} className="text-pink-400" />
                        ایمیل (اختیاری)
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                        <Input
                          placeholder="example@email.com"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          classNames={{
                            input: "text-white font-medium",
                            inputWrapper: "relative h-14 bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg transition-all"
                          }}
                          size="lg"
                          radius="lg"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-200 flex items-center gap-2">
                      <Phone size={16} className="text-green-400" />
                      شماره تماس
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                      <Input
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        classNames={{
                          input: "text-white font-medium text-center",
                          inputWrapper: "relative h-14 bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg transition-all"
                        }}
                        size="lg"
                        radius="lg"
                        dir="ltr"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-200 flex items-center gap-2">
                      <FileText size={16} className="text-blue-400" />
                      موضوع (اختیاری)
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                      <Input
                        placeholder="موضوع پیام خود را بنویسید"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        classNames={{
                          input: "text-white font-medium",
                          inputWrapper: "relative h-14 bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg transition-all"
                        }}
                        size="lg"
                        radius="lg"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-200 flex items-center gap-2">
                      <MessageCircle size={16} className="text-orange-400" />
                      توضیحات
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                      <Textarea
                        placeholder="پیام خود را با جزئیات بنویسید..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        minRows={6}
                        classNames={{
                          input: "text-white font-medium",
                          inputWrapper: "relative bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg transition-all"
                        }}
                        radius="lg"
                      />
                    </div>
                  </div>
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="relative group w-full overflow-hidden rounded-2xl shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] animate-gradient"></div>
                      <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black py-3 text-lg flex items-center justify-center gap-3 transition-all group-hover:scale-105">
                        <Send size={22} className="group-hover:translate-x-1 transition-transform" />
                        <span>ثبت و ارسال پیام</span>
                      </div>
                    </button>
                  </div>
                </form>
              </CardBody>
            </Card>

            <Card className="border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl overflow-hidden shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <CardBody className="p-0">
                <div className="relative w-full h-[450px] bg-slate-900/80 overflow-hidden rounded-3xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.6297488481753!2d51.42174!3d35.75889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzVCsDQ1JzMyLjAiTiA1McKwMjUnMTguMyJF!5e0!3m2!1sen!2s!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 opacity-80 grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/60 pointer-events-none" />
                  <div className="absolute bottom-6 right-6 bg-slate-950/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 shadow-2xl">
                    <div className="flex items-center gap-3" dir="rtl">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                        <MapPin size={24} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">دفتر مرکزی آسا پلاس</p>
                        <p className="text-xs text-gray-400">کلیک کنید برای مسیریابی</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </main>

      <button className="fixed bottom-8 left-8 group z-50 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 animate-pulse transition-opacity"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 border-2 border-slate-950 rounded-full animate-pulse"></div>
        </div>
      </button>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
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
          animation: float 15s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-gradient {
          animation: gradient 8s ease infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .hover\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};



export default ContactPage