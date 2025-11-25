// components/products/ProductsPage.tsx
'use client';

import React, { useState } from 'react';
import {
  Button,
  Card,
  CardBody,
  Chip,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Input,
} from '@heroui/react';
import {
  Heart,
  Star,
  ChevronDown,
  Grid3x3,
  List,
  MessageCircle,
  TrendingUp,
  DollarSign,
  Eye,
  ShoppingBag,
  Filter,
  Search,
  Sparkles,
  Zap,
  TrendingDown,
  Package,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { ProductCard } from '@/components/products/ProductCard';

export interface Product {
  id: number;
  name: string;
  image: string;
  rating: number;
  price: string;
  originalPrice?: string;
  badge?: string;
  discount?: string;
  category?: string;
  sold?: number;
}

const ProductsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products: Product[] = [
    {
      id: 1,
      name: 'اشتراک RunwayML Pro',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۹۶۴,۰۰۰',
      badge: 'ماهانه',
      category: 'ai',
      sold: 150
    },
    {
      id: 2,
      name: 'اشتراک Leonardo AI',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۶۹۵,۰۰۰',
      badge: 'ماهانه',
      category: 'design',
      sold: 200
    },
    {
      id: 3,
      name: 'اشتراک Pictory AI (تبدیل خودکار متن به ویدیو)🚀',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۳,۳۲۷,۰۰۰',
      badge: 'ماهانه',
      category: 'ai',
      sold: 89
    },
    {
      id: 4,
      name: 'اشتراک Perplexity Pro',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۴۹۵,۰۰۰',
      badge: 'ماهانه',
      category: 'ai',
      sold: 320
    },
    {
      id: 5,
      name: 'اشتراک Poe Pro',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۹۶۷,۰۰۰',
      badge: 'ماهانه',
      category: 'ai',
      sold: 180
    },
    {
      id: 6,
      name: 'اشتراک Midjourney',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱,۲۹۵,۰۰۰',
      badge: 'ماهانه',
      category: 'design',
      sold: 500
    },
    {
      id: 7,
      name: 'اشتراک Cursor AI (نسخه Pro و Business)',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱۳۵,۰۰۰',
      originalPrice: '۱۵۰,۰۰۰',
      discount: '-۱۰٪',
      category: 'programming',
      sold: 450
    },
    {
      id: 8,
      name: 'اشتراک Gemini Advanced (Google One AI Premium)',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۱۲۹,۰۰۰',
      originalPrice: '۱۵۰,۰۰۰',
      discount: '-۱۴٪',
      category: 'ai',
      sold: 380
    },
    {
      id: 9,
      name: 'اشتراک Claude Pro🚀',
      image: '/api/placeholder/300/300',
      rating: 5.0,
      price: '۲,۵۹۰,۰۰۰',
      badge: 'ماهانه',
      category: 'ai',
      sold: 600
    },
  ];

  const categories = [
    { key: 'all', label: 'همه محصولات', icon: Package, count: products.length },
    { key: 'ai', label: 'هوش مصنوعی', icon: Sparkles, count: products.filter(p => p.category === 'ai').length },
    { key: 'design', label: 'ابزارهای طراحی', icon: TrendingUp, count: products.filter(p => p.category === 'design').length },
    { key: 'programming', label: 'برنامه‌نویسی', icon: Zap, count: products.filter(p => p.category === 'programming').length },
  ];

  const sortOptions = [
    { key: 'newest', label: 'جدیدترین', icon: TrendingUp },
    { key: 'popular', label: 'پربازدیدترین', icon: Eye },
    { key: 'bestseller', label: 'پرفروش‌ترین', icon: ShoppingBag },
    { key: 'cheapest', label: 'ارزان‌ترین', icon: TrendingDown },
    { key: 'expensive', label: 'گران‌ترین', icon: DollarSign },
  ];

  const totalPages = 3;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.01)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-12 space-y-12">
        {/* Header Section */}
        <div className="space-y-8 animate-fade-in-up">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm" dir="rtl">
            <Link href="/" className="text-gray-400 hover:text-purple-400 transition-colors">
              خانه
            </Link>
            <ChevronDown size={16} className="text-gray-600 rotate-[-90deg]" />
            <span className="text-white font-medium">محصولات</span>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div dir="rtl" className="space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2">
                <Sparkles size={16} className="text-purple-400 animate-pulse" />
                <span className="text-sm text-purple-300 font-medium">فروشگاه آساپلاس</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 leading-tight">
                همه محصولات و اشتراک‌ها
              </h1>
              
              {/* Description */}
              <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                با ترکیب بهترین ابزارهای هوش مصنوعی، طراحی و برنامه‌نویسی؛ دسترسی سریع و امن را تجربه کنید.
              </p>

              {/* Stats */}
              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Package size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">{products.length}</p>
                    <p className="text-xs text-gray-500">محصول</p>
                  </div>
                </div>
                <div className="w-px h-12 bg-slate-800"></div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Star size={20} className="text-white fill-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">۴.۹</p>
                    <p className="text-xs text-gray-500">امتیاز</p>
                  </div>
                </div>
              </div>
            </div>

            {/* View Mode & Sort */}
            <div className="flex flex-col gap-4 w-full lg:w-auto">
              {/* Search Bar */}
              <Input
                placeholder="جستجو در محصولات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                startContent={<Search className="text-gray-400" size={20} />}
                classNames={{
                  base: "w-full lg:w-80",
                  input: "text-sm text-white placeholder:text-gray-400",
                  inputWrapper: "h-12 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 data-[hover=true]:bg-slate-900 group-data-[focus=true]:bg-slate-900 group-data-[focus=true]:border-purple-500/50",
                }}
                dir="rtl"
              />

              <div className="flex items-center gap-3">
                {/* View Mode Toggle */}
                <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-xl p-1">
                  <Button
                    onClick={() => setViewMode('grid')}
                    className={`p-2.5 rounded-lg transition-all ${
                      viewMode === 'grid'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Grid3x3 size={20} />
                  </Button>
                  <Button
                    onClick={() => setViewMode('list')}
                    className={`p-2.5 rounded-lg transition-all ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <List size={20} />
                  </Button>
                </div>

                {/* Sort Dropdown */}
                <Dropdown dir="rtl">
                  <DropdownTrigger>
                    <Button
                      variant="flat"
                      className="bg-slate-900/60 border border-slate-800 text-white font-medium px-6 hover:bg-slate-900 hover:border-slate-700"
                      endContent={<ChevronDown size={18} />}
                      radius="lg"
                    >
                      <span className="flex items-center gap-2">
                        <Filter size={18} className="text-purple-400" />
                        <span className="text-sm">
                          {sortOptions.find(opt => opt.key === sortBy)?.label}
                        </span>
                      </span>
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Sort options"
                    selectedKeys={[sortBy]}
                    onSelectionChange={(keys) => setSortBy(Array.from(keys)[0] as string)}
                    className="min-w-[200px]"
                  >
                    {sortOptions.map((option) => (
                      <DropdownItem
                        key={option.key}
                        startContent={<option.icon size={16} />}
                        className="text-right"
                      >
                        {option.label}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
          </div>

          {/* Categories Filter */}
          <div className="flex flex-wrap gap-3" dir="rtl">
            {categories.map((category, index) => (
              <Button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`group animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Chip
                  className={`h-11 px-5 font-bold cursor-pointer transition-all duration-300 ${
                    selectedCategory === category.key
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                      : 'bg-slate-900/60 border border-slate-800 text-gray-300 hover:border-purple-500/50 hover:text-white hover:scale-105'
                  }`}
                  startContent={
                    <category.icon 
                      size={18} 
                      className={selectedCategory === category.key ? 'text-white' : 'text-purple-400'}
                    />
                  }
                >
                  <span className="flex items-center gap-2">
                    {category.label}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      selectedCategory === category.key 
                        ? 'bg-white/20' 
                        : 'bg-slate-800'
                    }`}>
                      {category.count}
                    </span>
                  </span>
                </Chip>
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div 
          className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up w-full"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ProductCard product={product} viewMode={viewMode} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center pt-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-2" dir="rtl">
            <Button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-700 text-gray-300 hover:border-purple-500/50 hover:text-white hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <ArrowRight size={18} />
            </Button>

            {[1, 2, 3].map((page) => (
              <Button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`min-w-10 h-10 px-4 flex items-center justify-center rounded-xl font-bold transition-all ${
                  currentPage === page
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'border border-slate-700 text-gray-300 hover:border-purple-500/50 hover:text-white hover:bg-slate-800'
                }`}
              >
                {page}
              </Button>
            ))}

            <Button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-700 text-gray-300 hover:border-purple-500/50 hover:text-white hover:bg-slate-800 transition-all">
              <ArrowLeft size={18} />
            </Button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="inline-flex flex-col items-center gap-4 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center animate-pulse">
              <Zap size={32} className="text-white fill-white" />
            </div>
            <div dir="rtl">
              <h3 className="text-2xl font-black text-white mb-2">محصول مورد نظرتان را پیدا نکردید؟</h3>
              <p className="text-gray-400 mb-4">با پشتیبانی ما در تماس باشید تا بهترین راهنمایی را دریافت کنید</p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 shadow-lg hover:shadow-purple-500/50 hover:scale-105"
                radius="full"
                startContent={<MessageCircle size={20} />}
              >
                تماس با پشتیبانی
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Support Button */}
      <Link href="/support">
        <Button className="fixed bottom-8 left-8 w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/40 hover:scale-110 transition-all z-50 group animate-gradient">
          <MessageCircle className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></span>
        </Button>
      </Link>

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
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default ProductsPage