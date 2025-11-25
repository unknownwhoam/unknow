"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button, Chip, Input } from '@heroui/react';
import { Package, Search, Filter, Clock, CheckCircle2, XCircle, Eye, Download, Sparkles } from 'lucide-react';

interface Order {
  id: string;
  productName: string;
  productImage: string;
  date: string;
  price: string;
  status: 'completed' | 'pending' | 'cancelled';
  orderNumber: string;
}

const OrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const orders: Order[] = [
    {
      id: '1',
      productName: 'اشتراک پلی استیشن پلاس Essential',
      productImage: '🎮',
      date: '۱۴۰۳/۰۸/۱۵',
      price: '۱,۷۴۵,۰۰۰',
      status: 'completed',
      orderNumber: 'ASA-۱۲۳۴۵'
    },
    {
      id: '2',
      productName: 'Duolingo MAX - اشتراک ۱ ماهه',
      productImage: '🦉',
      date: '۱۴۰۳/۰۸/۱۰',
      price: '۲۴۹,۰۰۰',
      status: 'pending',
      orderNumber: 'ASA-۱۲۳۴۴'
    },
    {
      id: '3',
      productName: 'بازی Battlefield 6 دلاکس',
      productImage: '⚔️',
      date: '۱۴۰۳/۰۸/۰۵',
      price: '۱,۲۰۰,۰۰۰',
      status: 'cancelled',
      orderNumber: 'ASA-۱۲۳۴۳'
    }
  ];

  const getStatusConfig = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return {
          label: 'تکمیل شده',
          color: 'from-green-500 to-emerald-500',
          icon: CheckCircle2,
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500/30'
        };
      case 'pending':
        return {
          label: 'در انتظار',
          color: 'from-yellow-500 to-orange-500',
          icon: Clock,
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30'
        };
      case 'cancelled':
        return {
          label: 'لغو شده',
          color: 'from-red-500 to-pink-500',
          icon: XCircle,
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/30'
        };
    }
  };

  return (
    <div dir="rtl">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-blue-600/10 backdrop-blur-sm border border-blue-500/20 rounded-full px-4 py-2 mb-4">
          <Package size={16} className="text-blue-400" />
          <span className="text-sm text-blue-300 font-medium">مدیریت سفارشات</span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-cyan-400 to-blue-400 mb-4">
          سفارش‌های من
        </h1>
        <p className="text-gray-400 text-lg">مشاهده و مدیریت تمام سفارشات خود</p>
      </div>

        {/* Search and Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2">
            <Input
              placeholder="جستجو در سفارشات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              startContent={<Search className="text-gray-400" size={20} />}
              className="w-full"
              classNames={{
                input: "bg-slate-900/50 text-white",
                inputWrapper: "bg-slate-900/50 border border-slate-800/50 hover:border-blue-500/50 rounded-2xl h-14"
              }}
            />
          </div>
          <Button
            className="h-14 bg-slate-900/50 border border-slate-800/50 hover:border-purple-500/50 text-gray-300 font-medium rounded-2xl"
            startContent={<Filter size={20} />}
          >
            فیلتر وضعیت
          </Button>
        </div>

        {/* Orders Grid */}
        {orders.length === 0 ? (
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
            <CardBody className="p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">هنوز سفارشی ندارید</h3>
              <p className="text-gray-400 mb-6">اولین خرید خود را انجام دهید</p>
              <Button
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold px-8"
                radius="full"
                size="lg"
              >
                مشاهده محصولات
              </Button>
            </CardBody>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const statusConfig = getStatusConfig(order.status);
              const StatusIcon = statusConfig.icon;

              return (
                <Card
                  key={order.id}
                  className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-blue-500/50 transition-all duration-500 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardBody className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                      {/* Product Info */}
                      <div className="lg:col-span-7 p-6 flex items-center gap-6">
                        {/* Product Image/Icon */}
                        <div className="relative">
                          <div className={`absolute inset-0 bg-gradient-to-br ${statusConfig.color} rounded-2xl blur-xl opacity-30`}></div>
                          <div className={`relative w-20 h-20 bg-gradient-to-br ${statusConfig.color} rounded-2xl flex items-center justify-center text-4xl shadow-2xl`}>
                            {order.productImage}
                          </div>
                        </div>

                        {/* Product Details */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                              {order.productName}
                            </h3>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm text-gray-400">
                              شماره سفارش: <span className="text-gray-300 font-medium">{order.orderNumber}</span>
                            </p>
                            <p className="text-sm text-gray-400">
                              تاریخ: <span className="text-gray-300">{order.date}</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Status and Price */}
                      <div className="lg:col-span-3 p-6 flex flex-col justify-center border-t lg:border-t-0 lg:border-r border-slate-800/50">
                        <div className="mb-4">
                          <p className="text-sm text-gray-400 mb-2">وضعیت سفارش</p>
                          <div className={`inline-flex items-center gap-2 ${statusConfig.bgColor} ${statusConfig.borderColor} border rounded-xl px-4 py-2`}>
                            <StatusIcon size={16} className="text-current" />
                            <span className="font-medium">{statusConfig.label}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 mb-1">مبلغ</p>
                          <p className={`text-2xl font-black text-transparent bg-clip-text bg-gradient-to-l ${statusConfig.color}`}>
                            {order.price} <span className="text-base">تومان</span>
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="lg:col-span-2 p-6 flex flex-col gap-3 justify-center bg-slate-800/30 border-t lg:border-t-0 lg:border-r border-slate-800/50">
                        <Button
                          className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/50"
                          radius="lg"
                          size="sm"
                          startContent={<Eye size={16} />}
                        >
                          جزئیات
                        </Button>
                        {order.status === 'completed' && (
                          <Button
                            variant="bordered"
                            className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10"
                            radius="lg"
                            size="sm"
                            startContent={<Download size={16} />}
                          >
                            دانلود
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        )}

      {/* Pagination */}
      {orders.length > 0 && (
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-8 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-700 rounded-full hover:bg-gray-600 cursor-pointer transition-all"></div>
          <div className="w-2 h-2 bg-gray-700 rounded-full hover:bg-gray-600 cursor-pointer transition-all"></div>
        </div>
      )}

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
    </div>
  );
};

export default OrdersPage;