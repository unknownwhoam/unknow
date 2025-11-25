'use client';

import React from 'react';
import { Card, CardBody, Button, Chip } from '@heroui/react';
import { Heart, Star, Eye, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import Link from 'next/link';

export const SimilarProducts = () => {
  const products = [
    {
      id: 1,
      name: 'اشتراک Leonardo Ai',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۶۹۵,۰۰۰',
      originalPrice: '۲,۶۹۵,۰۰۰',
      badge: 'ماهانه'
    },
    {
      id: 2,
      name: 'اشتراک Cursor AI (نسخه Pro و Business)',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۹۶۷,۰۰۰',
      originalPrice: '۱,۱۳۵,۰۰۰',
      badge: 'ماهانه'
    },
    {
      id: 3,
      name: 'اشتراک Poe Pro',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۹۶۴,۰۰۰',
      badge: 'ماهانه'
    },
    {
      id: 4,
      name: 'اشتراک RunwayML Pro',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۹۶۴,۰۰۰',
      badge: 'ماهانه'
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <div className="flex items-center justify-between" dir="rtl">
        <h2 className="text-3xl font-black text-white flex items-center gap-3">
          <div className="w-1.5 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
          محصولات مشابه
        </h2>
        <Link href="/products">
          <Button
            variant="bordered"
            className="border-2 border-slate-700 hover:border-purple-500 text-gray-300 hover:text-white hover:scale-105 transition-all shadow-lg"
            radius="full"
            endContent={<ChevronLeft size={18} />}
          >
            مشاهده همه
          </Button>
        </Link>
      </div>

      <div className="relative">
        <button 
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 border-0 rounded-2xl shadow-2xl shadow-purple-500/50 flex items-center justify-center hover:scale-110 transition-all" 
          aria-label="Previous"
        >
          <ChevronLeft size={24} className="text-white" />
        </button>
        <button 
          className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 border-0 rounded-2xl shadow-2xl shadow-purple-500/50 flex items-center justify-center hover:scale-110 transition-all" 
          aria-label="Next"
        >
          <ChevronRight size={24} className="text-white" />
        </button>

        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 pb-4 px-2">
            {products.map((product, index) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card
                  className="group min-w-[300px] border border-slate-800 bg-slate-900/50 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 cursor-pointer backdrop-blur-xl animate-fade-in-up rounded-3xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  isPressable
                >
                  <CardBody className="p-0">
                    <div className="relative aspect-square bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden rounded-t-3xl">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover p-6 opacity-80 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <button className="absolute top-4 right-4 w-11 h-11 bg-slate-950/80 backdrop-blur-sm border border-slate-700 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 hover:border-pink-500/50 transition-all">
                        <Heart size={18} className="text-white hover:text-pink-400" />
                      </button>
                      {product.badge && (
                        <Chip
                          className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold border-2 border-slate-900 shadow-lg"
                          size="sm"
                          radius="full"
                          startContent={<Zap size={12} className="fill-white" />}
                        >
                          {product.badge}
                        </Chip>
                      )}
                    </div>
                    <div className="p-6 space-y-4" dir="rtl">
                      <h3 className="text-base font-bold text-white line-clamp-2 min-h-[48px] group-hover:text-purple-400 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-3 py-1.5">
                          <Star size={16} className="fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-bold text-white">{product.rating}</span>
                        </div>
                        <span className="text-xs text-gray-400">(۱۲۴ نظر)</span>
                      </div>
                      <div className="space-y-2">
                        {product.originalPrice && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500 line-through">
                              {product.originalPrice}
                            </span>
                            <Chip size="sm" radius="full" className="bg-red-500/20 border border-red-500/30 text-red-300 font-bold h-5">
                              تخفیف
                            </Chip>
                          </div>
                        )}
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400">
                            {product.price}
                          </span>
                          <span className="text-xs text-gray-500">تومان</span>
                        </div>
                      </div>
                      <Button
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all"
                        size="md"
                        radius="full"
                        endContent={<Eye size={16} />}
                      >
                        مشاهده محصول
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

