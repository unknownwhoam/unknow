// components/products/ProductCard.tsx
'use client';

import React, { useState } from 'react';
import { Button, Card, CardBody, Chip } from '@heroui/react';
import { Heart, Star, Eye, ShoppingBag, Zap, TrendingDown } from 'lucide-react';
import Link from 'next/link';
import { Product } from '@/app/products/page';

interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
}

export const ProductCard = ({ product, viewMode }: ProductCardProps) => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <Card
      className="group w-full border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 overflow-hidden"
      isPressable
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.id}`}>
        <CardBody className="p-0">
          <div className={`flex ${viewMode === 'list' ? 'flex-row' : 'flex-col'} `}>
            {/* Image Section */}
            <div className={`relative bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden ${
              viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'
            }`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50"></div>

              {/* Image */}
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-cover p-6 opacity-90 transition-all duration-500 ${
                  isHovered ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
                }`}
              />

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              {/* Favorite Button */}
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleFavorite(product.id);
                }}
                className="absolute top-3 right-3 w-11 h-11 bg-slate-950/80 backdrop-blur-sm border border-slate-700 rounded-xl flex items-center justify-center shadow-lg hover:scale-110 hover:bg-slate-900 transition-all z-10"
              >
                <Heart
                  size={20}
                  className={`transition-all duration-300 ${
                    favorites.includes(product.id) 
                      ? 'fill-pink-500 text-pink-500 scale-125' 
                      : 'text-gray-300 group-hover:text-pink-400'
                  }`}
                />
              </Button>

              {/* Badge or Discount */}
              {product.badge && !product.discount && (
                <Chip
                  className="absolute bottom-3 left-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold shadow-lg border-2 border-slate-900"
                  size="sm"
                  startContent={<Zap size={14} className="fill-white" />}
                >
                  {product.badge}
                </Chip>
              )}

              {product.discount && (
                <div className="absolute bottom-3 left-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-500 blur-lg opacity-70 animate-pulse"></div>
                    <Chip
                      className="relative bg-gradient-to-r from-red-500 to-orange-500 text-white font-black shadow-xl border-2 border-slate-900"
                      size="sm"
                      startContent={<TrendingDown size={14} className="animate-bounce" />}
                    >
                      {product.discount}
                    </Chip>
                  </div>
                </div>
              )}

              {/* Sold Badge */}
              {product.sold && (
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm border border-slate-700 rounded-lg px-2 py-1 flex items-center gap-1">
                  <ShoppingBag size={12} className="text-green-400" />
                  <span className="text-xs text-white font-bold">{product.sold}+</span>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className={`p-6 flex flex-col justify-between ${viewMode === 'list' ? 'flex-1' : ''}`} dir="rtl">
              <div className="space-y-3">
                {/* Title */}
                <h3 className={`font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-l from-purple-400 to-pink-400 transition-all duration-300 ${
                  viewMode === 'list' ? 'text-xl line-clamp-1' : 'text-base line-clamp-2 min-h-[48px]'
                }`}>
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-2 py-1">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-white">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">(۱۲۴ نظر)</span>
                  {viewMode === 'list' && (
                    <>
                      <div className="w-px h-4 bg-slate-700"></div>
                      <Chip size="sm" className="bg-purple-500/10 border border-purple-500/30 text-purple-300 font-medium">
                        {product.category === 'ai' ? 'هوش مصنوعی' : product.category === 'design' ? 'طراحی' : 'برنامه‌نویسی'}
                      </Chip>
                    </>
                  )}
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex items-end justify-between gap-4 pt-4 mt-4 border-t border-slate-800">
                <div className="flex-1">
                  {product.originalPrice && (
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-sm text-gray-500 line-through">
                        {product.originalPrice}
                      </span>
                      <Chip 
                        size="sm" 
                        className="bg-red-500/10 border border-red-500/30 text-red-300 font-bold h-5 animate-pulse"
                      >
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
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-6 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:scale-105 transition-all"
                  size="md"
                  radius="lg"
                  endContent={<Eye size={16} />}
                >
                  مشاهده
                </Button>
              </div>
            </div>
          </div>
        </CardBody>
      </Link>
    </Card>
  );
};

