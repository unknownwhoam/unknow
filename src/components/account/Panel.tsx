"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button } from '@heroui/react';
import { User, Grid3x3, Luggage, Bell, FileText, MapPin, Users, Heart, LogOut, Sparkles, TrendingUp, ShoppingBag, Ticket } from 'lucide-react';

const UserPanel = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const userData = {
    name: 'نام و نام خانوادگی',
    phone: '۰۹۳۷۷۱۷۴۴۳۱',
    email: 'user@example.com',
    referralCode: 'ASA۳۰۶۲',
    nationalId: '-',
    job: '-'
  };

  const menuItems = [
    { icon: Grid3x3, label: 'پیشخوان', key: 'dashboard' },
    { icon: Luggage, label: 'سفارش‌ها', key: 'orders' },
    { icon: Ticket, label: 'پشتیبانی و تیکت‌ها', key: 'tickets' },
    { icon: MapPin, label: 'آدرس‌ها', key: 'addresses' },
    { icon: Users, label: 'اطلاعات حساب کاربری', key: 'profile' },
    { icon: Heart, label: 'محصولات مورد علاقه', key: 'favorites' },
    { icon: LogOut, label: 'خروج از حساب کاربری', key: 'logout' }
  ];

  const stats = [
    { label: 'سفارش‌ها', value: '۰', color: 'from-blue-600 to-cyan-600' },
    { label: 'تیکت‌ها', value: '۰', color: 'from-purple-600 to-pink-600' },
    { label: 'علاقه‌مندی‌ها', value: '۰', color: 'from-yellow-500 to-orange-500' },
    { label: 'آدرس‌ها', value: '۰', color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-r from-pink-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10" dir="rtl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl">
              <CardBody className="p-0">
                {/* User Info Header */}
                <div className="relative h-48 bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 overflow-hidden">
                  {/* Animated Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:24px_24px] animate-pulse"></div>
                  </div>
                  
                  {/* Floating Shapes */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 bg-white/10 rounded-full blur-xl animate-float-slow"></div>

                  <div className="relative h-full flex flex-col items-center justify-center p-6 text-white">
                    {/* Avatar */}
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-white/20 rounded-full blur-xl"></div>
                      <div className="relative w-20 h-20 bg-white/20 backdrop-blur-md rounded-full border-4 border-white/50 flex items-center justify-center">
                        <User className="w-10 h-10" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-purple-700"></div>
                    </div>
                    
                    {/* User Info */}
                    <h3 className="font-bold text-lg mb-1">{userData.name}</h3>
                    <p className="text-sm opacity-90 mb-2">{userData.phone}</p>
                    
                    {/* Referral Badge */}
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-1.5 text-xs font-medium flex items-center gap-2">
                      <Sparkles size={12} />
                      <span>{userData.referralCode}</span>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="p-3">
                  {menuItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveSection(item.key)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl mb-2 transition-all duration-300 group ${
                        activeSection === item.key
                          ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border border-purple-500/30 shadow-lg'
                          : 'hover:bg-slate-800/50 text-gray-300 border border-transparent hover:border-slate-700/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          activeSection === item.key
                            ? 'bg-gradient-to-br from-purple-600 to-pink-600'
                            : 'bg-slate-800/50 group-hover:bg-slate-700/50'
                        }`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <span className="text-gray-500 group-hover:text-gray-400 transition-colors">‹</span>
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {/* Header */}
            <div className="mb-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2 mb-4">
                <Sparkles size={16} className="text-purple-400" />
                <span className="text-sm text-purple-300 font-medium">داشبورد کاربری</span>
              </div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400">
                خوش آمدید 👋
              </h1>
              <p className="text-gray-400 mt-2">مدیریت حساب کاربری و سفارشات خود</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-purple-500/50 transition-all duration-500 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  isPressable
                >
                  <CardBody className="p-6 text-center relative">
                    {/* Background Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                    
                    <div className="relative">
                      <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                      <p className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br ${stat.color}`}>
                        {stat.value}
                      </p>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>

            {/* User Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
                <CardBody className="text-center p-6">
                  <p className="text-gray-400 mb-2 text-sm">شغل</p>
                  <p className="font-semibold text-lg text-white">{userData.job}</p>
                </CardBody>
              </Card>
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
                <CardBody className="text-center p-6">
                  <p className="text-gray-400 mb-2 text-sm">کدملی</p>
                  <p className="font-semibold text-lg text-white">{userData.nationalId}</p>
                </CardBody>
              </Card>
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
                <CardBody className="text-center p-6">
                  <p className="text-gray-400 mb-2 text-sm">شماره همراه</p>
                  <p className="font-semibold text-lg text-white">{userData.phone}</p>
                </CardBody>
              </Card>
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
                <CardBody className="text-center p-6">
                  <p className="text-gray-400 mb-2 text-sm">پست الکترونیک</p>
                  <p className="font-semibold text-lg text-white">{userData.email}</p>
                </CardBody>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all duration-500">
                <CardBody className="p-8 text-center min-h-[250px] flex flex-col items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <ShoppingBag className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">آخرین سفارش‌های من</h3>
                    <p className="text-gray-400 mb-6">هنوز سفارشی ثبت نکرده‌اید</p>
                    <Button
                      className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold px-8 shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300"
                      radius="full"
                      endContent={<TrendingUp size={18} />}
                    >
                      مشاهده محصولات
                    </Button>
                  </div>
                </CardBody>
              </Card>

              {/* Support Tickets */}
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden group hover:border-purple-500/50 transition-all duration-500">
                <CardBody className="p-8 text-center min-h-[250px] flex flex-col items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <Ticket className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">تیکت‌های پشتیبانی</h3>
                    <p className="text-gray-400 mb-6">هیچ تیکت فعالی ندارید</p>
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
                      radius="full"
                      endContent={<Bell size={18} />}
                    >
                      ایجاد تیکت جدید
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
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
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default UserPanel;