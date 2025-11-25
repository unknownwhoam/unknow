"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button, useDisclosure } from '@heroui/react';
import { User, Grid3x3, Luggage, MapPin, Users, Heart, LogOut, Sparkles, Ticket } from 'lucide-react';
import LogoutModal from '@/components/account/Logout';
import OrdersPage from '@/components/account/Orders';
import TicketsPage from '@/components/account/Tickets';
import ProfilePage from '@/components/account/Profile';
import FavoritesPage from '@/components/account/Favorites';
import AddressesPage from '@/components/account/Address';

type PageType = 'dashboard' | 'orders' | 'tickets' | 'addresses' | 'profile' | 'favorites';

const Dashboard = () => {
  const [activePage, setActivePage] = useState<PageType>('dashboard');
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const userData = {
    name: 'علی احمدی',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    email: 'ali.ahmadi@example.com',
    referralCode: 'ASA۳۰۶۲',
    nationalId: '۰۰۲۳۴۵۶۷۸۹',
    job: 'توسعه دهنده نرم افزار'
  };

  const menuItems = [
    { icon: Grid3x3, label: 'پیشخوان', key: 'dashboard' as PageType },
    { icon: Luggage, label: 'سفارش‌ها', key: 'orders' as PageType },
    { icon: Ticket, label: 'پشتیبانی و تیکت‌ها', key: 'tickets' as PageType },
    { icon: MapPin, label: 'آدرس‌ها', key: 'addresses' as PageType },
    { icon: Users, label: 'اطلاعات حساب کاربری', key: 'profile' as PageType },
    { icon: Heart, label: 'محصولات مورد علاقه', key: 'favorites' as PageType },
  ];

  const stats = [
    { label: 'سفارش‌ها', value: '۱۲', color: 'from-blue-600 to-cyan-600' },
    { label: 'تیکت‌ها', value: '۳', color: 'from-purple-600 to-pink-600' },
    { label: 'علاقه‌مندی‌ها', value: '۸', color: 'from-yellow-500 to-orange-500' },
    { label: 'آدرس‌ها', value: '۲', color: 'from-green-500 to-emerald-500' }
  ];

  const handleLogout = () => {
    // Implement logout logic here
    console.log('Logging out...');
    // Redirect to login page or home
  };

  const renderContent = () => {
    switch (activePage) {
      case 'orders':
        return <OrdersPage />;
      case 'tickets':
        return <TicketsPage />;
      case 'addresses':
        return <AddressesPage />;
      case 'profile':
        return <ProfilePage />;
      case 'favorites':
        return <FavoritesPage />;
      default:
        return (
          <>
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

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all duration-500">
                <CardBody className="p-8 text-center min-h-[250px] flex flex-col items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <Luggage className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">سفارش‌های من</h3>
                    <p className="text-gray-400 mb-6">مشاهده و پیگیری سفارشات</p>
                    <Button
                      onPress={() => setActivePage('orders')}
                      className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold px-8 hover:shadow-lg hover:shadow-blue-500/50"
                      radius="full"
                    >
                      مشاهده
                    </Button>
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden group hover:border-purple-500/50 transition-all duration-500">
                <CardBody className="p-8 text-center min-h-[250px] flex flex-col items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <Ticket className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">پشتیبانی</h3>
                    <p className="text-gray-400 mb-6">ارتباط با تیم پشتیبانی</p>
                    <Button
                      onPress={() => setActivePage('tickets')}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 hover:shadow-lg hover:shadow-purple-500/50"
                      radius="full"
                    >
                      تیکت‌ها
                    </Button>
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden group hover:border-pink-500/50 transition-all duration-500">
                <CardBody className="p-8 text-center min-h-[250px] flex flex-col items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-600/5 to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-pink-600 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <Heart className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">علاقه‌مندی‌ها</h3>
                    <p className="text-gray-400 mb-6">محصولات مورد علاقه</p>
                    <Button
                      onPress={() => setActivePage('favorites')}
                      className="bg-gradient-to-r from-pink-600 to-red-600 text-white font-bold px-8 hover:shadow-lg hover:shadow-pink-500/50"
                      radius="full"
                    >
                      مشاهده
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>

            <style jsx>{`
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
              
              .animate-fade-in-up {
                animation: fade-in-up 0.8s ease-out forwards;
              }
            `}</style>
          </>
        );
    }
  };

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
          {/* Sidebar - Always Visible */}
          <div className="lg:col-span-3">
            <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl sticky top-4">
              <CardBody className="p-0">
                {/* User Info Header */}
                <div className="relative h-48 bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:24px_24px] animate-pulse"></div>
                  </div>
                  
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 bg-white/10 rounded-full blur-xl animate-float-slow"></div>

                  <div className="relative h-full flex flex-col items-center justify-center p-6 text-white">
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-white/20 rounded-full blur-xl"></div>
                      <div className="relative w-20 h-20 bg-white/20 backdrop-blur-md rounded-full border-4 border-white/50 flex items-center justify-center">
                        <User className="w-10 h-10" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-purple-700"></div>
                    </div>
                    
                    <h3 className="font-bold text-lg mb-1">{userData.name}</h3>
                    <p className="text-sm opacity-90 mb-2">{userData.phone}</p>
                    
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
                      onClick={() => setActivePage(item.key)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl mb-2 transition-all duration-300 group ${
                        activePage === item.key
                          ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border border-purple-500/30 shadow-lg'
                          : 'hover:bg-slate-800/50 text-gray-300 border border-transparent hover:border-slate-700/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          activePage === item.key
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
                  
                  {/* Logout Button */}
                  <button
                    onClick={onOpen}
                    className="w-full flex items-center justify-between p-4 rounded-xl mt-4 transition-all duration-300 group hover:bg-red-500/10 text-gray-300 hover:text-red-400 border border-transparent hover:border-red-500/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 bg-slate-800/50 group-hover:bg-red-500/20">
                        <LogOut className="w-5 h-5" />
                      </div>
                      <span className="font-medium">خروج از حساب کاربری</span>
                    </div>
                    <span className="text-gray-500 group-hover:text-red-400 transition-colors">‹</span>
                  </button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <LogoutModal 
        isOpen={isOpen} 
        onOpenChange={onOpenChange}
        onConfirm={handleLogout}
      />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;