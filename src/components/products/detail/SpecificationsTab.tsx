'use client';

import React, { useState } from 'react';
import { Card, CardBody, Tabs, Tab, Button, Chip, Avatar, Progress } from '@heroui/react';
import { Star, Package, Clock, Sparkles, MessageCircle, Zap, Shield, Plus, Minus, CheckCircle2, ThumbsUp, TrendingUp, X } from 'lucide-react';

export const SpecificationsTab = () => {
  const [selectedTab, setSelectedTab] = useState('reviews');

  return (
    <Card className="border border-slate-800 bg-slate-900/50 backdrop-blur-xl overflow-hidden animate-fade-in-up rounded-3xl shadow-2xl" style={{ animationDelay: '0.4s' }}>
      <CardBody className="p-8">
        <Tabs
          selectedKey={selectedTab}
          onSelectionChange={(key) => setSelectedTab(key as string)}
          classNames={{
            tabList: "gap-8 w-full relative rounded-none p-0 border-b-2 border-slate-800",
            cursor: "w-full bg-gradient-to-r from-purple-600 to-pink-600 h-1 rounded-t-lg",
            tab: "max-w-fit px-0 h-14 text-gray-400 hover:text-white transition-colors",
            tabContent: "group-data-[selected=true]:text-white font-bold text-base"
          }}
          dir="rtl"
        >
          <Tab 
            key="reviews" 
            title={
              <div className="flex items-center gap-2">
                <Star size={18} />
                <span>نظرات کاربران</span>
              </div>
            }
          >
            <div className="py-8 space-y-8" dir="rtl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-white flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                  امتیاز و دیدگاه کاربران
                </h3>
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all"
                  size="sm"
                  radius="full"
                  startContent={<Plus size={16} />}
                >
                  ثبت نظر جدید
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border border-slate-800 bg-gradient-to-br from-slate-800/50 to-slate-900/50 hover:border-purple-500/50 transition-all rounded-3xl shadow-xl hover:shadow-purple-500/20">
                  <CardBody className="text-center p-8 space-y-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-2xl"></div>
                      <div className="relative text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 to-orange-400">
                        ۵.۰
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={24} 
                          className="fill-yellow-400 text-yellow-400 animate-pulse" 
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-400">بر اساس ۱۲۴ نظر</p>
                    <Chip className="bg-green-500/20 border border-green-500/30 text-green-300 font-bold" radius="full">
                      عالی
                    </Chip>
                  </CardBody>
                </Card>

                <Card className="border border-slate-800 bg-slate-800/50 hover:border-purple-500/50 transition-all rounded-3xl shadow-xl hover:shadow-purple-500/20">
                  <CardBody className="p-6 space-y-4">
                    <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                      <TrendingUp size={18} className="text-purple-400" />
                      توزیع امتیازها
                    </h4>
                    {[
                      { stars: 5, count: 100, color: 'bg-green-500' },
                      { stars: 4, count: 20, color: 'bg-lime-500' },
                      { stars: 3, count: 4, color: 'bg-yellow-500' },
                      { stars: 2, count: 0, color: 'bg-orange-500' },
                      { stars: 1, count: 0, color: 'bg-red-500' },
                    ].map((item) => (
                      <div key={item.stars} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <Star size={14} className="fill-yellow-400 text-yellow-400" />
                            <span className="text-white font-medium">{item.stars}</span>
                          </div>
                          <span className="text-gray-400">{item.count} نظر</span>
                        </div>
                        <Progress 
                          value={(item.count / 124) * 100} 
                          classNames={{
                            base: "max-w-full",
                            indicator: item.color,
                            track: "bg-slate-700"
                          }}
                          size="sm"
                          radius="full"
                        />
                      </div>
                    ))}
                  </CardBody>
                </Card>

                <Card className="border border-slate-800 bg-slate-800/50 hover:border-purple-500/50 transition-all rounded-3xl shadow-xl hover:shadow-purple-500/20">
                  <CardBody className="p-6 space-y-4">
                    <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                      <MessageCircle size={18} className="text-pink-400" />
                      آمار نظرات
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-all group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <CheckCircle2 size={18} className="text-green-400" />
                          </div>
                          <span className="text-sm text-gray-300">مثبت</span>
                        </div>
                        <span className="text-lg font-bold text-white">۱۰۰</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700 hover:border-yellow-500/50 transition-all group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Minus size={18} className="text-yellow-400" />
                          </div>
                          <span className="text-sm text-gray-300">خنثی</span>
                        </div>
                        <span className="text-lg font-bold text-white">۲۰</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700 hover:border-red-500/50 transition-all group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <X size={18} className="text-red-400" />
                          </div>
                          <span className="text-sm text-gray-300">منفی</span>
                        </div>
                        <span className="text-lg font-bold text-white">۴</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white">آخرین نظرات</h4>
                {[1, 2, 3].map((review) => (
                  <Card key={review} className="border border-slate-800 bg-slate-800/30 hover:bg-slate-800/50 transition-all rounded-2xl shadow-lg hover:shadow-purple-500/10">
                    <CardBody className="p-6" dir="rtl">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar 
                            src={`/api/placeholder/40/40`}
                            className="w-12 h-12 border-2 border-purple-500/50"
                          />
                          <div>
                            <p className="font-bold text-white">کاربر {review}</p>
                            <p className="text-xs text-gray-400">۲ روز پیش</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed mb-4">
                        محصول فوق‌العاده‌ای است! کیفیت عالی و پشتیبانی سریع. قطعا به دیگران توصیه می‌کنم.
                      </p>
                      <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
                        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-green-400 transition-colors group">
                          <ThumbsUp size={16} className="group-hover:scale-110 transition-transform" />
                          <span>مفید (۱۲)</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors">
                          <MessageCircle size={16} />
                          <span>پاسخ</span>
                        </button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </div>
          </Tab>

          <Tab 
            key="complementary" 
            title={
              <div className="flex items-center gap-2">
                <Package size={18} />
                <span>مشخصات</span>
              </div>
            }
          >
            <div className="py-8 space-y-6" dir="rtl">
              <h3 className="text-2xl font-black text-white flex items-center gap-3 mb-6">
                <div className="w-1.5 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                مشخصات فنی
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'نوع اشتراک', value: 'اولین اشتراک، تمدید اشتراک', icon: Package },
                  { label: 'زمان اشتراک', value: 'ماهانه، سالیانه', icon: Clock },
                  { label: 'پلتفرم', value: 'وب، iOS، Android', icon: Sparkles },
                  { label: 'پشتیبانی', value: '۲۴/۷ فارسی و انگلیسی', icon: MessageCircle },
                  { label: 'تحویل', value: 'فوری و خودکار', icon: Zap },
                  { label: 'گارانتی', value: 'بازگشت وجه تا ۷ روز', icon: Shield },
                ].map((spec, index) => (
                  <div 
                    key={index}
                    className="group flex items-center justify-between p-5 bg-slate-800/30 hover:bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all shadow-lg hover:shadow-purple-500/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <spec.icon size={20} className="text-white" />
                      </div>
                      <span className="font-medium text-white">{spec.label}</span>
                    </div>
                    <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">{spec.value}</span>
                  </div>
                ))}
              </div>
              <Card className="border border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-pink-900/20 mt-8 rounded-3xl shadow-xl shadow-purple-500/10">
                <CardBody className="p-6" dir="rtl">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles size={18} className="text-purple-400" />
                    ویژگی‌های اضافی
                  </h4>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                      <span>دسترسی به تمام قابلیت‌های پریمیوم</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                      <span>آپدیت‌های رایگان و مادام‌العمر</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                      <span>پشتیبانی اختصاصی با پاسخگویی سریع</span>
                    </li>
                  </ul>
                </CardBody>
              </Card>
            </div>
          </Tab>

          <Tab 
            key="questions" 
            title={
              <div className="flex items-center gap-2">
                <MessageCircle size={18} />
                <span>پرسش‌ها</span>
              </div>
            }
          >
            <div className="py-8" dir="rtl">
              <div className="border-2 border-dashed border-slate-700 rounded-3xl py-16 bg-slate-800/30 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900/50 rounded-2xl mb-4">
                  <MessageCircle size={40} className="text-gray-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">هنوز پرسشی ثبت نشده</h4>
                <p className="text-gray-400 mb-6">اولین نفری باشید که سوال می‌پرسد</p>
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all"
                  size="lg"
                  radius="full"
                  startContent={<Plus size={18} />}
                >
                  ثبت پرسش جدید
                </Button>
              </div>
            </div>
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  );
};

