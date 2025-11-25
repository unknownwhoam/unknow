"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button, Input, Avatar } from '@heroui/react';
import { User, Mail, Phone, MapPin, Briefcase, Calendar, Shield, Camera, Save, Edit } from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'علی احمدی',
    email: 'ali.ahmadi@example.com',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    nationalId: '۰۰۲۳۴۵۶۷۸۹',
    job: 'توسعه دهنده نرم افزار',
    birthDate: '۱۳۷۰/۰۵/۱۵',
    address: 'تهران، ولیعصر'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const profileFields = [
    { 
      icon: User, 
      label: 'نام و نام خانوادگی', 
      field: 'fullName',
      color: 'from-blue-600 to-cyan-600' 
    },
    { 
      icon: Mail, 
      label: 'ایمیل', 
      field: 'email',
      color: 'from-purple-600 to-pink-600' 
    },
    { 
      icon: Phone, 
      label: 'شماره تماس', 
      field: 'phone',
      color: 'from-green-600 to-emerald-600' 
    },
    { 
      icon: Shield, 
      label: 'کد ملی', 
      field: 'nationalId',
      color: 'from-orange-600 to-red-600' 
    },
    { 
      icon: Calendar, 
      label: 'تاریخ تولد', 
      field: 'birthDate',
      color: 'from-pink-600 to-purple-600' 
    },
    { 
      icon: MapPin, 
      label: 'آدرس', 
      field: 'address',
      color: 'from-cyan-600 to-blue-600' 
    }
  ];

  return (
    <>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-blue-600/10 backdrop-blur-sm border border-blue-500/20 rounded-full px-4 py-2 mb-4">
          <User size={16} className="text-blue-400" />
          <span className="text-sm text-blue-300 font-medium">اطلاعات شخصی</span>
        </div>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-purple-400 to-pink-400 mb-4">
              حساب کاربری من
            </h1>
            <p className="text-gray-400 text-lg">مشاهده و ویرایش اطلاعات حساب کاربری</p>
          </div>
          <Button
            onPress={() => setIsEditing(!isEditing)}
            className={`font-bold px-8 shadow-lg hover:scale-105 transition-all duration-300 ${
              isEditing 
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-green-500/50' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-blue-500/50'
            }`}
            radius="full"
            size="lg"
            startContent={isEditing ? <Save size={20} /> : <Edit size={20} />}
          >
            {isEditing ? 'ذخیره تغییرات' : 'ویرایش اطلاعات'}
          </Button>
        </div>
      </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl overflow-hidden">
              <CardBody className="p-8">
                {/* Avatar Section */}
                <div className="relative mb-6">
                  <div className="relative mx-auto w-32 h-32">
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-2xl opacity-50"></div>
                    
                    {/* Avatar */}
                    <div className="relative w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-2xl">
                      <User className="w-16 h-16 text-white" />
                    </div>

                    {/* Camera Button */}
                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-lg hover:scale-110 transition-transform">
                      <Camera size={18} className="text-white" />
                    </button>
                  </div>
                </div>

                {/* User Info */}
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">{formData.fullName}</h2>
                  <p className="text-gray-400 mb-4">{formData.email}</p>
                  
                  {/* Status Badge */}
                  <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-400 font-medium">فعال</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-800/50 rounded-2xl p-4 text-center border border-slate-700/50">
                    <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-cyan-400 mb-1">
                      ۱۲
                    </p>
                    <p className="text-xs text-gray-400">سفارش</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-2xl p-4 text-center border border-slate-700/50">
                    <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400 mb-1">
                      ۳
                    </p>
                    <p className="text-xs text-gray-400">تیکت</p>
                  </div>
                </div>

                {/* Membership Info */}
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">نوع عضویت</p>
                      <p className="text-white font-bold">طلایی</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400">عضو از: ۱۴۰۲/۰۳/۱۵</p>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Information Form */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
              <CardBody className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Edit className="w-5 h-5 text-white" />
                  </div>
                  اطلاعات حساب کاربری
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profileFields.map((field, index) => {
                    const FieldIcon = field.icon;
                    return (
                      <div
                        key={field.field}
                        className="animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="relative">
                          {isEditing ? (
                            <Input
                              label={field.label}
                              value={formData[field.field as keyof typeof formData]}
                              onChange={(e) => handleInputChange(field.field, e.target.value)}
                              variant="bordered"
                              startContent={
                                <div className={`w-8 h-8 bg-gradient-to-br ${field.color} rounded-lg flex items-center justify-center`}>
                                  <FieldIcon size={16} className="text-white" />
                                </div>
                              }
                              classNames={{
                                input: "text-white pr-12",
                                label: "text-gray-400",
                                inputWrapper: "border-slate-700 hover:border-purple-500 h-14"
                              }}
                            />
                          ) : (
                            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 hover:border-blue-500/50 transition-all">
                              <div className="flex items-center gap-3 mb-2">
                                <div className={`w-8 h-8 bg-gradient-to-br ${field.color} rounded-lg flex items-center justify-center`}>
                                  <FieldIcon size={16} className="text-white" />
                                </div>
                                <span className="text-sm text-gray-400">{field.label}</span>
                              </div>
                              <p className="text-white font-medium pr-11">
                                {formData[field.field as keyof typeof formData] || '-'}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Security Section */}
                <div className="mt-8 pt-8 border-t border-slate-800/50">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                    امنیت حساب
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button
                      className="bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/50 text-gray-300 font-medium h-12"
                      radius="lg"
                    >
                      تغییر رمز عبور
                    </Button>
                    <Button
                      className="bg-slate-800/50 border border-slate-700/50 hover:border-green-500/50 text-gray-300 font-medium h-12"
                      radius="lg"
                    >
                      احراز هویت دو مرحله‌ای
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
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
};

export default ProfilePage;