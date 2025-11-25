"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button, Input } from '@heroui/react';
import { Heart, Search, ShoppingCart, Trash2, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';

interface FavoriteProduct {
  id: string;
  name: string;
  icon: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  category: string;
  inStock: boolean;
  bgGradient: string;
}

const FavoritesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<FavoriteProduct[]>([
    {
      id: '1',
      name: 'اشتراک پلی استیشن پلاس Essential',
      icon: '🎮',
      price: '۱,۷۴۵,۰۰۰',
      originalPrice: '۱,۸۵۰,۰۰۰',
      discount: '۵٪',
      category: 'اشتراک گیمینگ',
      inStock: true,
      bgGradient: 'from-blue-600 to-cyan-600'
    },
    {
      id: '2',
      name: 'Duolingo MAX - اشتراک ۱ ماهه',
      icon: '🦉',
      price: '۲۴۹,۰۰۰',
      originalPrice: '۳۵۰,۰۰۰',
      discount: '۲۵٪',
      category: 'آموزش زبان',
      inStock: true,
      bgGradient: 'from-purple-600 to-pink-600'
    },
    {
      id: '3',
      name: 'بازی Battlefield 6 دلاکس',
      icon: '⚔️',
      price: '۱,۲۰۰,۰۰۰',
      originalPrice: '۱,۵۰۰,۰۰۰',
      discount: '۲۰٪',
      category: 'بازی های ویدیویی',
      inStock: true,
      bgGradient: 'from-red-600 to-orange-600'
    },
    {
      id: '4',
      name: 'اشتراک Netflix Premium',
      icon: '🎬',
      price: '۴۵۰,۰۰۰',
      category: 'سرگرمی',
      inStock: false,
      bgGradient: 'from-red-600 to-pink-600'
    }
  ]);

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  return (
    <>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-pink-600/10 backdrop-blur-sm border border-pink-500/20 rounded-full px-4 py-2 mb-4">
          <Heart size={16} className="text-pink-400" />
          <span className="text-sm text-pink-300 font-medium">علاقه‌مندی‌ها</span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-pink-400 via-red-400 to-pink-400 mb-4">
          محصولات مورد علاقه
        </h1>
        <p className="text-gray-400 text-lg">محصولات مورد علاقه خود را مدیریت کنید</p>
      </div>

        {/* Search Bar */}
        <div className="mb-8">
          <Input
            placeholder="جستجو در علاقه‌مندی‌ها..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            startContent={<Search className="text-gray-400" size={20} />}
            className="w-full"
            classNames={{
              input: "bg-slate-900/50 text-white",
              inputWrapper: "bg-slate-900/50 border border-slate-800/50 hover:border-pink-500/50 rounded-2xl h-14"
            }}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
            <CardBody className="text-center p-4">
              <p className="text-gray-400 text-sm mb-1">کل محصولات</p>
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-pink-400 to-red-400">
                {favorites.length}
              </p>
            </CardBody>
          </Card>
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
            <CardBody className="text-center p-4">
              <p className="text-gray-400 text-sm mb-1">موجود</p>
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-emerald-400">
                {favorites.filter(f => f.inStock).length}
              </p>
            </CardBody>
          </Card>
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
            <CardBody className="text-center p-4">
              <p className="text-gray-400 text-sm mb-1">تخفیف‌دار</p>
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 to-orange-400">
                {favorites.filter(f => f.discount).length}
              </p>
            </CardBody>
          </Card>
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
            <CardBody className="text-center p-4">
              <p className="text-gray-400 text-sm mb-1">ناموجود</p>
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gray-400 to-gray-500">
                {favorites.filter(f => !f.inStock).length}
              </p>
            </CardBody>
          </Card>
        </div>

        {/* Products Grid */}
        {favorites.length === 0 ? (
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
            <CardBody className="p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-600 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">هیچ محصولی در علاقه‌مندی‌ها نیست</h3>
              <p className="text-gray-400 mb-6">محصولات مورد علاقه خود را اضافه کنید</p>
              <Link href="/products">
                <Button
                  className="bg-gradient-to-r from-pink-600 to-red-600 text-white font-bold px-8"
                  radius="full"
                  size="lg"
                  endContent={<TrendingUp size={20} />}
                >
                  مشاهده محصولات
                </Button>
              </Link>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((product, index) => (
              <Card
                key={product.id}
                className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-pink-500/50 transition-all duration-500 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-pink-500/20 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardBody className="p-0">
                  {/* Product Header */}
                  <div className={`relative h-48 bg-gradient-to-br ${product.bgGradient} overflow-hidden`}>
                    {/* Animated Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:24px_24px] animate-pulse"></div>
                    </div>

                    {/* Floating Shapes */}
                    <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl animate-float"></div>
                    <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float-slow"></div>

                    {/* Discount Badge */}
                    {product.discount && (
                      <div className="absolute top-4 right-4 z-20">
                        <div className="relative">
                          <div className="absolute inset-0 bg-red-500 blur-xl opacity-70 animate-pulse"></div>
                          <div className="relative bg-gradient-to-br from-red-500 to-red-600 text-white px-3 py-1.5 rounded-xl font-bold text-sm shadow-2xl border border-red-400/50 flex items-center gap-1">
                            <Zap size={14} className="fill-white" />
                            <span>{product.discount}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Stock Status */}
                    <div className="absolute top-4 left-4 z-20">
                      <div className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        product.inStock 
                          ? 'bg-green-500/20 border border-green-500/30 text-green-400' 
                          : 'bg-gray-500/20 border border-gray-500/30 text-gray-400'
                      }`}>
                        {product.inStock ? 'موجود' : 'ناموجود'}
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFavorite(product.id)}
                      className="absolute bottom-4 right-4 z-20 w-10 h-10 bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-xl flex items-center justify-center hover:bg-red-500/30 transition-all hover:scale-110"
                    >
                      <Heart size={18} className="text-red-400 fill-red-400" />
                    </button>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                    {/* Product Icon */}
                    <div className="relative h-full flex items-center justify-center">
                      <div className="text-7xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 drop-shadow-2xl">
                        {product.icon}
                      </div>
                    </div>
                  </div>

                  {/* Product Content */}
                  <div className="p-5">
                    {/* Category */}
                    <p className="text-xs text-gray-500 mb-2">{product.category}</p>

                    {/* Product Name */}
                    <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-pink-400 transition-colors">
                      {product.name}
                    </h3>

                    {/* Price */}
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        {product.originalPrice && (
                          <p className="text-xs text-gray-500 line-through mb-1">
                            {product.originalPrice} تومان
                          </p>
                        )}
                        <div className="flex items-baseline gap-1">
                          <p className={`text-2xl font-black text-transparent bg-clip-text bg-gradient-to-l ${product.bgGradient}`}>
                            {product.price}
                          </p>
                          <span className="text-xs text-gray-400">تومان</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button
                        className={`flex-1 font-bold ${
                          product.inStock
                            ? `bg-gradient-to-r ${product.bgGradient} text-white hover:shadow-lg`
                            : 'bg-slate-800/50 text-gray-500 cursor-not-allowed'
                        }`}
                        radius="lg"
                        isDisabled={!product.inStock}
                        startContent={<ShoppingCart size={16} />}
                      >
                        {product.inStock ? 'خرید' : 'ناموجود'}
                      </Button>
                      <Button
                        isIconOnly
                        variant="flat"
                        className="bg-red-500/20 hover:bg-red-500/30 text-red-400"
                        radius="lg"
                        onPress={() => removeFavorite(product.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(-10px); }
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
    </>
  );
};

export default FavoritesPage;