// components/MagazinePage.tsx
'use client';

import React, { useState } from 'react';
import {
  Card,
  CardBody,
  Input,
  Chip,
  Button,
} from '@heroui/react';
import {
  Search,
  Clock,
  MessageCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  BookOpen,
  User,
  Calendar,
  ArrowRight,
  Zap,
  Star,
  Filter,
} from 'lucide-react';
import Link from 'next/link';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  views: number;
  comments: number;
  gradient?: string;
}

const MagazinePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('همه');

  const categories = ['همه', 'تکنولوژی', 'موسیقی', 'هوش مصنوعی', 'مقایسه', 'نقد و بررسی'];

  const articles: Article[] = [
    {
      id: 1,
      title: 'دلایل برای خرید گوشی نابینگ فون یک',
      excerpt: 'Nothing Phone با سیستم منحصر به فرد نورپردازی و طراحی شفاف، تجربه‌ای متفاوت از گوشی‌های هوشمند ارائه می‌دهد. این دستگاه با ترکیب نوآوری در طراحی و سخت‌افزار قدرتمند، انتخابی عالی برای کسانی است که به دنبال تمایز هستند...',
      image: '/api/placeholder/600/400',
      category: 'تکنولوژی',
      date: '۲ روز پیش',
      readTime: '۵ دقیقه',
      views: 1326,
      comments: 12,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'دلایل خرید اشتراک Spotify',
      excerpt: 'در دنیای امروز که موسیقی بخش جدایی‌ناپذیری از زندگی است، اسپاتیفای با ارائه میلیون‌ها آهنگ و پادکست، راحتی استثنایی را به همراه دارد. با اشتراک پریمیوم، استفاده بدون تبلیغات و امکان گوش‌دادن آفلاین امکان‌پذیر است...',
      image: '/api/placeholder/400/300',
      category: 'موسیقی',
      date: '۳ روز پیش',
      readTime: '۳ دقیقه',
      views: 26929,
      comments: 45,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 3,
      title: 'دلایل برای خرید اشتراک ChatGPT',
      excerpt: 'در دنیای پیشرفته فناوری امروز، نیاز به ابزارهای هوشمند در زندگی روزمره و حرفه‌ای افزایش یافته است. چت‌جی‌پی‌تی با قابلیت‌های پیشرفته خود برای تولید متن طبیعی و پاسخگویی سریع، نقشی مهم در بهبود بهره‌وری دارد...',
      image: '/api/placeholder/600/400',
      category: 'هوش مصنوعی',
      date: '۵ روز پیش',
      readTime: '۴ دقیقه',
      views: 3699,
      comments: 28,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 4,
      title: 'مقایسه آیفون ۱۶ پرو مکس با گلکسی اس۲۴ اولترا سامسونگ',
      excerpt: 'در بازار گوشی‌های پرچمدار امروز، این دو غول صنعت همواره در رقابت هستند. در این مقاله نگاهی عمیق به مزایا و معایب هر دو می‌اندازیم تا بتوانید انتخاب بهتری برای خرید خود داشته باشید...',
      image: '/api/placeholder/400/300',
      category: 'مقایسه',
      date: '۱ هفته پیش',
      readTime: '۸ دقیقه',
      views: 5749,
      comments: 67,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 5,
      title: 'مقایسه لپ‌تاپ لنوو با ایسوس',
      excerpt: 'مقایسه لپ‌تاپ‌های لنوو با ایسوس در دنیای تکنولوژی از اهمیت ویژه‌ای برخوردار است. هر دو برند در ارائه محصولات با کیفیت و قیمت مناسب موفق عمل کرده‌اند. در این مقاله به بررسی جامع این دو می‌پردازیم...',
      image: '/api/placeholder/400/300',
      category: 'مقایسه',
      date: '۱۰ روز پیش',
      readTime: '۶ دقیقه',
      views: 2234,
      comments: 34,
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      id: 6,
      title: 'نقد و بررسی اندروید ۱۵ جدید',
      excerpt: 'اندروید ۱۵ با ویژگی‌های جدید و بهبودهای امنیتی، تجربه کاربری بهتری را وعده می‌دهد. این نسخه با تمرکز بر حریم خصوصی و عملکرد بهتر، گام مهمی در تکامل سیستم‌عامل اندروید محسوب می‌شود...',
      image: '/api/placeholder/400/300',
      category: 'نقد و بررسی',
      date: '۲ هفته پیش',
      readTime: '۱۰ دقیقه',
      views: 4749,
      comments: 89,
      gradient: 'from-pink-500 to-purple-500',
    },
  ];

  const popularArticles: Article[] = articles.slice(0, 3);

  const RegularCard = ({ article, index = 0 }: { article: Article; index?: number }) => (
    <Card
      className="group border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 cursor-pointer h-full animate-fade-in-up overflow-hidden"
      style={{ animationDelay: `${index * 0.1}s` }}
      isPressable
    >
      <Link href={`/blog/${article.id}`}>
        <CardBody className="p-0 flex flex-col h-full">
          <div className="relative h-56 overflow-hidden bg-slate-900/70 rounded-t-3xl">
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient || 'from-purple-600/20 to-pink-600/20'} opacity-30 group-hover:opacity-50 transition-opacity`}></div>
            
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
            />
            
            {/* Category Badge */}
            <div className="absolute top-4 left-4 z-10">
              <Chip
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg backdrop-blur-sm border border-white/20"
                size="sm"
                radius="full"
                startContent={<Sparkles size={12} className="fill-white" />}
              >
                {article.category}
              </Chip>
            </div>

            {/* Views Badge */}
            <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-sm border border-slate-700 rounded-xl px-3 py-1.5 flex items-center gap-2">
              <Eye size={14} className="text-purple-400" />
              <span className="text-xs font-bold text-white">{article.views.toLocaleString('fa-IR')}</span>
            </div>

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </div>

          <div className="p-6 flex-1 flex flex-col space-y-4" dir="rtl">
            <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-purple-400 transition-colors leading-tight">
              {article.title}
            </h3>

            <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed flex-1">
              {article.excerpt}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800 mt-auto">
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-purple-400" />
                  {article.readTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <MessageCircle size={14} className="text-pink-400" />
                  {article.comments}
                </span>
              </div>
              <span className="text-xs text-slate-500">{article.date}</span>
            </div>
          </div>
        </CardBody>
      </Link>
    </Card>
  );

  const LargeCard = ({ article }: { article: Article }) => (
    <Card
      className="group border-2 border-purple-500/30 rounded-3xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 cursor-pointer h-full overflow-hidden animate-fade-in-up"
      isPressable
    >
      <Link href={`/blog/${article.id}`}>
        <CardBody className="p-0 flex flex-col h-full">
          <div className="relative h-80 overflow-hidden bg-slate-900/70 rounded-t-3xl">
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient || 'from-purple-600/20 to-pink-600/20'} opacity-40 group-hover:opacity-60 transition-opacity`}></div>
            
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
            />
            
            {/* Trending Badge */}
            <div className="absolute top-6 right-6 z-10">
              <Chip
                className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-black shadow-2xl backdrop-blur-sm border-2 border-white/30 animate-pulse"
                size="lg"
                radius="full"
                startContent={<TrendingUp size={16} className="fill-white" />}
              >
                پرطرفدار
              </Chip>
            </div>

            {/* Category */}
            <div className="absolute top-6 left-6">
              <Chip
                className="bg-slate-950/90 backdrop-blur-sm text-purple-300 font-bold shadow-lg border border-purple-500/30"
                size="sm"
                radius="full"
              >
                {article.category}
              </Chip>
            </div>

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </div>

          <div className="p-8 flex-1 flex flex-col space-y-5" dir="rtl">
            <h3 className="text-2xl lg:text-3xl font-black text-white line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-l group-hover:from-purple-400 group-hover:to-pink-400 transition-all leading-tight">
              {article.title}
            </h3>

            <p className="text-base text-slate-300 line-clamp-4 leading-relaxed flex-1">
              {article.excerpt}
            </p>

            <div className="flex items-center justify-between pt-5 border-t-2 border-slate-800 mt-auto">
              <div className="flex items-center gap-6 text-base text-slate-400">
                <span className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-xl">
                  <Eye size={18} className="text-purple-400" />
                  {article.views.toLocaleString('fa-IR')}
                </span>
                <span className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-xl">
                  <MessageCircle size={18} className="text-pink-400" />
                  {article.comments}
                </span>
                <span className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-xl">
                  <Clock size={18} className="text-blue-400" />
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        </CardBody>
      </Link>
    </Card>
  );

  const SmallCard = ({ article, index = 0 }: { article: Article; index?: number }) => (
    <Card
      className="group border border-slate-800 rounded-2xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-500 cursor-pointer animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
      isPressable
    >
      <Link href={`/blog/${article.id}`}>
        <CardBody className="p-0">
          <div className="relative h-48 overflow-hidden bg-slate-900/70 rounded-t-2xl">
            <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient || 'from-purple-600/20 to-pink-600/20'} opacity-30 group-hover:opacity-50 transition-opacity`}></div>
            
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
            />

            <div className="absolute top-3 left-3">
              <Chip className="bg-slate-950/90 backdrop-blur-sm border border-slate-700 text-slate-100 font-bold" size="sm" radius="full">
                {article.category}
              </Chip>
            </div>
          </div>

          <div className="p-5 space-y-3" dir="rtl">
            <h3 className="text-base font-bold text-white line-clamp-2 group-hover:text-purple-400 transition-colors leading-tight">
              {article.title}
            </h3>

            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-slate-400">
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1">
                  <Eye size={12} />
                  {article.views.toLocaleString('fa-IR')}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={12} />
                  {article.comments}
                </span>
              </div>
              <span className="text-xs text-slate-500">{article.date}</span>
            </div>
          </div>
        </CardBody>
      </Link>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.01)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-16 space-y-16 z-10">
        <section className="space-y-10">
          {/* Header Section - Enhanced */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 animate-fade-in-up" dir="rtl">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2">
                <BookOpen size={16} className="text-purple-400" />
                <span className="text-sm text-purple-300 font-medium">مجله آساپلاس</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 animate-gradient bg-[length:200%_auto]">
                دنیای تکنولوژی و نوآوری
              </h1>
              
              <p className="text-slate-300 text-lg leading-relaxed">
                تازه‌ترین نقدها، مقایسه‌ها و آموزش‌های تیم ما را اینجا دنبال کنید؛ هر هفته با نگاه تازه‌ای به ابزارهای دیجیتال.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Chip className="bg-slate-900/50 border border-slate-800 text-slate-300" startContent={<Calendar size={14} />} radius="full">
                  به‌روزرسانی هفتگی
                </Chip>
                <Chip className="bg-slate-900/50 border border-slate-800 text-slate-300" startContent={<User size={14} />} radius="full">
                  +۱۰۰ نویسنده
                </Chip>
                <Chip className="bg-slate-900/50 border border-slate-800 text-slate-300" startContent={<Star size={14} className="fill-yellow-400 text-yellow-400" />} radius="full">
                  محتوای باکیفیت
                </Chip>
              </div>
            </div>

            {/* Search Box - Enhanced */}
            <div className="w-full max-w-md space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                <Input
                  placeholder="جستجو در مقالات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  startContent={<Search className="text-slate-400" size={20} />}
                  classNames={{
                    inputWrapper: "relative h-14 bg-slate-900/70 border-2 border-slate-800 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg backdrop-blur-xl",
                    input: "text-white placeholder:text-slate-400 font-medium"
                  }}
                  size="lg"
                  radius="lg"
                />
              </div>
              
              <Button
                className="w-full bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 text-slate-300 hover:text-white transition-all"
                radius="lg"
                startContent={<Filter size={18} />}
              >
                فیلتر پیشرفته
              </Button>
            </div>
          </div>

          {/* Categories - Enhanced */}
          <div className="flex flex-wrap gap-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }} dir="rtl">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-2xl font-bold transition-all shadow-lg ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105 shadow-purple-500/50'
                    : 'bg-slate-900/50 border border-slate-800 text-slate-300 hover:border-purple-500/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Hero Banner - Enhanced */}
          <div className="relative h-[480px] rounded-3xl overflow-hidden border-2 border-purple-500/30 bg-slate-950/60 shadow-2xl shadow-purple-500/20 animate-fade-in-up group" style={{ animationDelay: '0.3s' }}>
            <img
              src="/api/placeholder/1920/480"
              alt="Hero"
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-transparent" />
            
            {/* Floating Elements */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-purple-600/20 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-pink-600/20 rounded-full blur-3xl animate-float-slow"></div>

            <div className="absolute inset-0 flex items-center">
              <div className="px-12 py-8 max-w-3xl" dir="rtl">
                <Chip 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black shadow-2xl mb-6 animate-pulse" 
                  size="lg"
                  radius="full"
                  startContent={<Zap size={16} className="fill-white" />}
                >
                  نقد و تحلیل ویژه
                </Chip>
                
                <h2 className="text-5xl font-black mb-6 leading-tight text-white">
                  پریمیوم باکس؛ انقلاب استریم بی‌وقفه
                </h2>
                
                <p className="text-slate-200 text-xl mb-8 leading-relaxed">
                  تجربه کاربری یکپارچه، سرعت بالاتر و دسترسی به کتابخانه نامحدود؛ در این پرونده جزئیات را مرور می‌کنیم.
                </p>
                
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black px-10 py-7 text-lg shadow-2xl shadow-purple-500/50 hover:scale-105 transition-all"
                  size="lg"
                  radius="full"
                  endContent={<ArrowRight size={22} />}
                >
                  ادامه مطلب
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Posts Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between" dir="rtl">
            <h2 className="text-3xl lg:text-4xl font-black text-white flex items-center gap-3">
              <div className="w-1.5 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              جدیدترین مطالب
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2">
              <LargeCard article={articles[2]} />
            </div>
            <RegularCard article={articles[1]} index={0} />
            <RegularCard article={articles[0]} index={1} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <RegularCard article={articles[3]} index={2} />
            <RegularCard article={articles[4]} index={3} />
            <div className="lg:col-span-2">
              <LargeCard article={articles[5]} />
            </div>
          </div>
        </section>

        {/* Popular Posts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between" dir="rtl">
              <h2 className="text-3xl lg:text-4xl font-black text-white flex items-center gap-3">
                <div className="w-1.5 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                پرخواننده‌ترین مقالات
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article, index) => (
                <RegularCard key={article.id} article={article} index={index} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center justify-between sticky top-24" dir="rtl">
              <h2 className="text-2xl lg:text-3xl font-black text-white flex items-center gap-3">
                <TrendingUp size={28} className="text-purple-400" />
                پربحث‌ترین‌ها
              </h2>
            </div>
            <div className="flex flex-col gap-6 lg:max-h-[800px] lg:overflow-y-auto scrollbar-hide pr-1">
              {popularArticles.map((article, index) => (
                <SmallCard key={article.id} article={article} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Floating Chat Button */}
      <button className="fixed bottom-8 left-8 group z-50 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 animate-pulse transition-opacity"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
        </div>
      </button>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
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
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        
        .animate-gradient {
          animation: gradient 8s ease infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default MagazinePage;