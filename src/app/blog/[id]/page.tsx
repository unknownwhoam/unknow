// components/ArticlePage.tsx
'use client';

import React, { useState } from 'react';
import {
  Card,
  CardBody,
  Button,
  Chip,
  Input,
  Textarea,
  Divider,
} from '@heroui/react';
import {
  Share2,
  Clock,
  Eye,
  User,
  Calendar,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Send,
  Copy,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Star,
  Bookmark,
  Heart,
  Link2,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';

interface RelatedArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  views: number;
  comments: number;
  gradient?: string;
}

const ArticlePage = () => {
  const [rating, setRating] = useState<number | null>(null);
  const [userRating, setUserRating] = useState<'like' | 'dislike' | null>(null);
  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const relatedArticles: RelatedArticle[] = [
    {
      id: 1,
      title: 'دلایل برای خرید اشتراک ChatGPT',
      excerpt: 'در دنیای پیشرفته فناوری امروز، نیاز به ابزارهای هوشمند در زندگی روزمره و حرفه‌ای افزایش یافته است. چت‌جی‌پی‌تی با قابلیت‌های پیشرفته خود نقش مهمی دارد...',
      image: '/api/placeholder/300/200',
      category: 'هوش مصنوعی',
      readTime: '۳ دقیقه',
      views: 3699,
      comments: 28,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      title: 'دلایل خرید اشتراک Spotify',
      excerpt: 'در دنیای امروز که موسیقی بخش جدایی‌ناپذیری از زندگی است، اسپاتیفای با ارائه میلیون‌ها آهنگ و پادکست، راحتی استثنایی را به همراه دارد...',
      image: '/api/placeholder/300/200',
      category: 'موسیقی',
      readTime: '۳ دقیقه',
      views: 26929,
      comments: 45,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 3,
      title: 'دلایل برای خرید گوشی Nothing Phone',
      excerpt: 'Nothing Phone با سیستم منحصر به فرد نورپردازی و طراحی شفاف، تجربه‌ای متفاوت از گوشی‌های هوشمند ارائه می‌دهد...',
      image: '/api/placeholder/300/200',
      category: 'تکنولوژی',
      readTime: '۵ دقیقه',
      views: 1326,
      comments: 12,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 4,
      title: 'نقد و بررسی اندروید ۱۵ جدید',
      excerpt: 'اندروید ۱۵ با ویژگی‌های جدید و بهبودهای امنیتی، تجربه کاربری بهتری را وعده می‌دهد...',
      image: '/api/placeholder/300/200',
      category: 'نقد و بررسی',
      readTime: '۱۰ دقیقه',
      views: 4749,
      comments: 89,
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const SidebarCard = ({ article, index = 0 }: { article: RelatedArticle; index?: number }) => (
    <Card
      className="group border w-full border-slate-800 rounded-2xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-500 cursor-pointer animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
      isPressable
    >
      <Link href={`/blog/${article.id}`}>
        <CardBody className="p-4">
          <div className="flex gap-4">
            <div className="relative w-28 h-28 shrink-0 overflow-hidden rounded-xl bg-slate-900/70">
              <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient || 'from-purple-600/20 to-pink-600/20'} opacity-30 group-hover:opacity-50 transition-opacity`}></div>
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-2" dir="rtl">
              <Chip 
                className="bg-slate-800/50 border border-slate-700 text-slate-200 font-bold" 
                size="sm"
                radius="full"
              >
                {article.category}
              </Chip>
              <h4 className="text-sm font-bold text-white line-clamp-2 group-hover:text-purple-400 transition-colors leading-tight">
                {article.title}
              </h4>

              <div className="flex items-center gap-3 text-slate-400 text-xs">
                <span className="flex items-center gap-1">
                  <Clock size={12} className="text-purple-400" />
                  {article.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={12} className="text-pink-400" />
                  {article.views.toLocaleString('fa-IR')}
                </span>
              </div>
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

      <main className="relative mx-auto max-w-7xl px-4 py-16 space-y-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content - Left Side (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Breadcrumb - Enhanced */}
            <div className="flex items-center gap-2 text-sm text-slate-400 animate-fade-in-up" dir="rtl">
              <Link href="/" className="hover:text-purple-400 transition-colors">آسا‌پلاس</Link>
              <ChevronRight size={14} />
              <Link href="/blog" className="hover:text-purple-400 transition-colors">مجله</Link>
              <ChevronRight size={14} />
              <span className="text-purple-400 font-medium">مقایسه لپ‌تاپ اپل با ایسوس</span>
            </div>

            {/* Article Header - Enhanced */}
            <div dir="rtl" className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Chip 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg" 
                    size="md"
                    radius="full"
                    startContent={<Sparkles size={14} className="fill-white" />}
                  >
                    مقایسه
                  </Chip>
                  <Chip 
                    className="bg-slate-900/50 border border-slate-800 text-slate-300" 
                    size="md"
                    radius="full"
                    startContent={<TrendingUp size={14} className="text-green-400" />}
                  >
                    پرطرفدار
                  </Chip>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    isIconOnly
                    size="sm"
                    className="bg-slate-900/50 border border-slate-800 hover:border-purple-500/50 text-white hover:scale-110 transition-all"
                    radius="lg"
                    onClick={handleCopyLink}
                  >
                    {linkCopied ? <CheckCircle2 size={18} className="text-green-400" /> : <Share2 size={18} />}
                  </Button>
                  <Button
                    isIconOnly
                    size="sm"
                    className={`border transition-all ${
                      isBookmarked 
                        ? 'bg-purple-600 border-purple-500 text-white' 
                        : 'bg-slate-900/50 border-slate-800 hover:border-purple-500/50 text-white'
                    } hover:scale-110`}
                    radius="lg"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                    <Bookmark size={18} className={isBookmarked ? 'fill-white' : ''} />
                  </Button>
                  <Button
                    isIconOnly
                    size="sm"
                    className={`border transition-all ${
                      isLiked 
                        ? 'bg-pink-600 border-pink-500 text-white' 
                        : 'bg-slate-900/50 border-slate-800 hover:border-pink-500/50 text-white'
                    } hover:scale-110`}
                    radius="lg"
                    onClick={() => setIsLiked(!isLiked)}
                  >
                    <Heart size={18} className={isLiked ? 'fill-white' : ''} />
                  </Button>
                </div>
              </div>

              <h1 className="text-4xl lg:text-6xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 animate-gradient bg-[length:200%_auto]">
                مقایسه لپ‌تاپ اپل با ایسوس
              </h1>

              <p className="text-xl text-slate-300 leading-relaxed">
                در دنیای پیشرفته فناوری امروز، لپ‌تاپ‌ها نقش اساسی در زندگی روزمره و حرفه‌ای ما ایفا کرده و انتخاب
                یک لپ‌تاپ مناسب تاثیر قابل توجهی بر بهره‌وری، خلاقیت و حتی سرگرمی کاربران دارد.
              </p>
            </div>

            {/* Featured Image - Enhanced */}
            <div className="relative w-full h-[480px] rounded-3xl overflow-hidden border-2 border-purple-500/30 bg-slate-900/60 shadow-2xl shadow-purple-500/20 animate-fade-in-up group" style={{ animationDelay: '0.2s' }}>
              <img
                src="/api/placeholder/800/480"
                alt="Article"
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/90 via-slate-950/50 to-transparent" />
              
              {/* Floating Info Pills */}
              <div className="absolute bottom-8 right-8 flex flex-wrap gap-3 text-sm" dir="rtl">
                <div className="group/pill bg-slate-950/90 backdrop-blur-xl px-5 py-3 rounded-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-105 shadow-lg flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <User size={18} className="text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">نویسنده</p>
                    <p className="text-white font-bold">تیم آساپلاس</p>
                  </div>
                </div>
                
                <div className="bg-slate-950/90 backdrop-blur-xl px-5 py-3 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all hover:scale-105 shadow-lg">
                  <div className="flex items-center gap-2 text-white">
                    <Clock size={18} className="text-blue-400" />
                    <span className="font-bold">۸ دقیقه</span>
                  </div>
                </div>
                
                <div className="bg-slate-950/90 backdrop-blur-xl px-5 py-3 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-all hover:scale-105 shadow-lg">
                  <div className="flex items-center gap-2 text-white">
                    <Eye size={18} className="text-green-400" />
                    <span className="font-bold">۲,۴۵۶</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Article Content - Enhanced */}
            <div className="space-y-8 text-slate-200 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }} dir="rtl">
              <Card className="border border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden">
                <CardBody className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Sparkles size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-3">خلاصه مقاله</h3>
                      <p className="text-slate-300 leading-relaxed">
                        در این مقاله جامع، به مقایسه دقیق لپ‌تاپ‌های اپل و ایسوس در زمینه‌های مختلف می‌پردازیم. از طراحی و کیفیت ساخت گرفته تا عملکرد، قیمت و پشتیبانی.
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-black text-white flex items-center gap-3">
                  <div className="w-1.5 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                  مقایسه لپ‌تاپ اپل با ایسوس
                </h2>

                <p className="text-lg">
                  اپل، به عنوان یکی از مهم‌ترین و موفق‌ترین برندهای فناوری در دنیای امروز، با طراحی‌های نوآورانه و کیفیت ساخت بی‌نظیر، توانسته است جایگاه ویژه‌ای در بازار رقابتی جهانی داشته باشد. این شرکت با محصولات متنوع خود، از جمله آی‌مک، مک‌بوک، آیفون و آیپد، نه‌تنها در صنعت فناوری تحول بنیادین ایجاد کرده، بلکه نقش مهمی در دگرگونی دیدگاه‌های دیجیتال داشته است.
                </p>

                <h3 className="text-2xl font-bold text-white flex items-center gap-3 mt-8">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-cyan-600 rounded-full"></div>
                  تاریخچه شرکت اپل
                </h3>

                <p>
                  شرکت اپل، که امروزه به عنوان یکی از بزرگترین و موفق‌ترین شرکت‌های فناوری در جهان شناخته می‌شود، مسیری پر فراز و نشیب را طی کرده است. این شرکت در سال ۱۹۷۶ توسط استیو جابز، استیو وزنیاک و رونالد وین تاسیس شد. اولین محصول آنها، اپل ۱، یک کامپیوتر شخصی بود که به صورت دستی با تعداد محدود تولید شد.
                </p>

                <Card className="border border-slate-800 bg-slate-900/50 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl my-8">
                  <CardBody className="p-0">
                    <div className="relative h-96 overflow-hidden">
                      <img
                        src="/api/placeholder/800/400"
                        alt="Article Image"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                      <div className="absolute bottom-6 right-6 bg-slate-950/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl px-6 py-3">
                        <p className="text-sm text-slate-300">تصویر: تاریخچه محصولات اپل</p>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                <h3 className="text-2xl font-bold text-white flex items-center gap-3 mt-8">
                  <div className="w-1 h-8 bg-gradient-to-b from-green-600 to-emerald-600 rounded-full"></div>
                  تاریخچه شرکت ایسوس
                </h3>

                <p>
                  ایسوس، که در سال ۱۹۸۹ در تایوان تاسیس شد، ابتدا به عنوان یک شرکت تولیدکننده مادربرد شروع به کار کرد. با گذشت زمان، ایسوس توانست با توسعه محصولات خود در زمینه‌های مختلف فناوری، از جمله کارت گرافیک، دستگاه‌های شبکه، مونیتور و لپ‌تاپ، به یکی از برندهای شناخته‌شده در صنعت فناوری تبدیل شود.
                </p>

                <Card className="border border-blue-500/30 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden my-8">
                  <CardBody className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Star size={24} className="text-white fill-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-white mb-3">نکته مهم</h4>
                        <p className="text-slate-300 leading-relaxed">
                          ایسوس با تمرکز بر نوآوری و ارائه محصولات با کیفیت، توانست در بازار رقابتی جهانی جایگاه خود را تثبیت کند و به یکی از برندهای محبوب کاربران تبدیل شود.
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                <h3 className="text-2xl font-bold text-white flex items-center gap-3 mt-8">
                  <div className="w-1 h-8 bg-gradient-to-b from-orange-600 to-red-600 rounded-full"></div>
                  نتیجه‌گیری
                </h3>

                <p>
                  در این مقاله، ما به مقایسه دقیق بین لپ‌تاپ‌های اپل و ایسوس در زمینه‌های مختلف پرداختیم. اپل با مک‌بوک‌های خود، کیفیت ساخت برتر، سیستم‌عامل یکپارچه، عملکرد قدرتمند و تجربه کاربری عالی ارائه می‌دهد. ایسوس، از سوی دیگر، با تنوع بیشتر در مدل‌ها و قیمت‌ها، گزینه‌های متنوع‌تری را برای کاربران با نیازها و بودجه‌های مختلف فراهم می‌کند.
                </p>

                <Card className="border-2 border-green-500/30 bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden my-8">
                  <CardBody className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <CheckCircle2 size={24} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white mb-4">توصیه نهایی</h4>
                        <p className="text-slate-300 leading-relaxed mb-4">
                          برای خریدارانی که به دنبال کیفیت بالا، عملکرد قدرتمند و تجربه کاربری یکپارچه هستند، مک‌بوک‌های اپل انتخاب عالی است. برای کاربرانی که به دنبال تنوع بیشتر در مدل‌ها، قیمت‌های متفاوت و انعطاف‌پذیری در انتخاب سخت‌افزار هستند، لپ‌تاپ‌های ایسوس گزینه مناسبی خواهند بود.
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>

            {/* Feedback Section - Enhanced */}
            <Card className="border-2 border-purple-500/30 rounded-3xl bg-slate-900/50 backdrop-blur-xl shadow-2xl shadow-purple-500/20 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <CardBody className="p-8 lg:p-10 space-y-8">
                <div className="text-center space-y-3" dir="rtl">
                  <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-purple-300 font-medium">بازخورد شما</span>
                  </div>
                  <h3 className="text-3xl font-black text-white">نظر شما برای ما مهم است</h3>
                  <p className="text-sm text-slate-400">لطفا نظر خود درباره این مقاله را با ما در میان بگذارید</p>
                </div>

                <Divider className="border-slate-800" />

                {/* Copy Link Section */}
                <div className="relative group" dir="rtl">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <div className="relative flex items-center justify-between gap-4 rounded-2xl border-2 border-slate-800 bg-slate-800/50 p-5 hover:border-purple-500/50 transition-all">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Link2 size={20} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white mb-1">اشتراک‌گذاری لینک</p>
                        <p className="text-xs text-slate-400 truncate">https://asaplus.shop/blog/laptop-comparison</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className={`${
                        linkCopied 
                          ? 'bg-green-600 border-green-500' 
                          : 'bg-purple-600 hover:bg-purple-700 border-purple-500'
                      } text-white font-bold border transition-all`}
                      radius="lg"
                      onClick={handleCopyLink}
                      startContent={linkCopied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                    >
                      {linkCopied ? 'کپی شد' : 'کپی'}
                    </Button>
                  </div>
                </div>

                {/* Social Share */}
                <div className="flex items-center justify-center gap-4 flex-wrap" dir="rtl">
                  <span className="text-sm font-bold text-slate-300">اشتراک در:</span>
                  <div className="flex items-center gap-3">
                    {[
                      { icon: Instagram, color: 'from-pink-500 via-purple-500 to-orange-500' },
                      { icon: Twitter, color: 'from-blue-400 to-blue-600' },
                      { icon: Send, color: 'from-blue-400 to-blue-600' },
                      { icon: Facebook, color: 'from-blue-600 to-blue-800' },
                    ].map((social, index) => (
                      <button
                        key={index}
                        className={`group/btn w-11 h-11 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center shadow-lg hover:scale-110 transition-all`}
                      >
                        <social.icon size={20} className="text-white" />
                      </button>
                    ))}
                  </div>
                </div>

                <Divider className="border-slate-800" />

                {/* Rating Section - Enhanced */}
                <div className="text-center space-y-6" dir="rtl">
                  <div>
                    <h4 className="text-2xl font-black text-white mb-3">
                      مقاله را چطور ارزیابی می‌کنید؟
                    </h4>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Star size={24} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-3xl font-black text-white">۴.۸</span>
                      <span className="text-slate-400">از ۵</span>
                    </div>
                    <p className="text-sm text-slate-500">(بر اساس ۶۸ رای)</p>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="group transition-all hover:scale-125"
                      >
                        <Star
                          size={40}
                          className={`transition-all ${
                            rating && star <= rating
                              ? 'fill-yellow-400 text-yellow-400 drop-shadow-lg'
                              : 'fill-slate-700 text-slate-700 group-hover:fill-slate-600 group-hover:text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-4 flex-wrap pt-4">
                    <Button
                      size="lg"
                      className={`${
                        userRating === 'like'
                          ? 'bg-gradient-to-r from-emerald-600 to-green-600 border-emerald-500'
                          : 'bg-slate-800/50 border-slate-700 hover:border-emerald-500/50'
                      } text-white font-bold border-2 px-8 hover:scale-105 transition-all shadow-lg`}
                      radius="full"
                      startContent={<ThumbsUp size={20} className={userRating === 'like' ? 'fill-white' : ''} />}
                      onClick={() => setUserRating(userRating === 'like' ? null : 'like')}
                    >
                      دوست دارم
                    </Button>
                    <Button
                      size="lg"
                      className={`${
                        userRating === 'dislike'
                          ? 'bg-gradient-to-r from-rose-600 to-red-600 border-rose-500'
                          : 'bg-slate-800/50 border-slate-700 hover:border-rose-500/50'
                      } text-white font-bold border-2 px-8 hover:scale-105 transition-all shadow-lg`}
                      radius="full"
                      startContent={<ThumbsDown size={20} className={userRating === 'dislike' ? 'fill-white' : ''} />}
                      onClick={() => setUserRating(userRating === 'dislike' ? null : 'dislike')}
                    >
                      دوست ندارم
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Related Articles - Enhanced */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center justify-between" dir="rtl">
                <h3 className="text-3xl font-black text-white flex items-center gap-3">
                  <div className="w-1.5 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                  مطالب مرتبط
                </h3>
                <Button
                  variant="bordered"
                  className="border-2 border-slate-700 hover:border-purple-500 text-slate-300 hover:text-white"
                  radius="full"
                  endContent={<ArrowLeft size={18} />}
                >
                  مشاهده همه
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedArticles.map((article, index) => (
                  <Card
                    key={article.id}
                    className="group border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 cursor-pointer h-full overflow-hidden animate-fade-in-up"
                    style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                    isPressable
                  >
                    <Link href={`/blog/${article.id}`}>
                      <CardBody className="p-0 flex flex-col h-full">
                        <div className="relative h-48 overflow-hidden bg-slate-900/70 rounded-t-3xl">
                          <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient || 'from-purple-600/20 to-pink-600/20'} opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                          />
                          <Chip 
                            className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-sm border border-slate-700 text-slate-100 font-bold" 
                            size="sm"
                            radius="full"
                          >
                            {article.category}
                          </Chip>
                        </div>

                        <div className="p-5 flex-1 space-y-3" dir="rtl">
                          <h4 className="text-base font-bold text-white line-clamp-2 group-hover:text-purple-400 transition-colors leading-tight">
                            {article.title}
                          </h4>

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
                            <span className="text-xs text-slate-500">{article.readTime}</span>
                          </div>
                        </div>
                      </CardBody>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>

            {/* Comments Section - Enhanced */}
            <Card className="border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl shadow-xl animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <CardBody className="p-8 lg:p-10 space-y-8">
                <div className="flex items-center justify-between" dir="rtl">
                  <h3 className="text-3xl font-black text-white flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                      <MessageCircle size={24} className="text-white" />
                    </div>
                    نظرات کاربران
                  </h3>
                  <Chip className="bg-slate-800/50 border border-slate-700 text-slate-300 font-bold" size="lg" radius="full">
                    ۰ دیدگاه
                  </Chip>
                </div>

                <Card className="border-2 border-dashed border-slate-800 bg-slate-800/30 rounded-2xl">
                  <CardBody className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900/50 rounded-2xl mb-4">
                      <MessageCircle size={40} className="text-slate-600" />
                    </div>
                    <p className="text-slate-400 text-lg">هنوز دیدگاهی ثبت نشده است</p>
                    <p className="text-slate-500 text-sm mt-2">اولین نفری باشید که نظر می‌دهد</p>
                  </CardBody>
                </Card>

                <Divider className="border-slate-800" />

                <div className="space-y-6" dir="rtl">
                  <h4 className="text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles size={20} className="text-purple-400" />
                    دیدگاه خود را ثبت کنید
                  </h4>

                  <form className="space-y-5">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                      <Textarea
                        placeholder="دیدگاه خود را بنویسید... *"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        minRows={6}
                        classNames={{
                          input: "text-white font-medium",
                          inputWrapper: "relative bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg"
                        }}
                        radius="lg"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                        <Input
                          placeholder="نام و نام خانوادگی *"
                          value={commentName}
                          onChange={(e) => setCommentName(e.target.value)}
                          classNames={{
                            input: "text-white font-medium",
                            inputWrapper: "relative h-14 bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg"
                          }}
                          size="lg"
                          radius="lg"
                          startContent={<User size={18} className="text-slate-400" />}
                        />
                      </div>

                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-20 transition-opacity"></div>
                        <Input
                          placeholder="ایمیل *"
                          type="email"
                          value={commentEmail}
                          onChange={(e) => setCommentEmail(e.target.value)}
                          classNames={{
                            input: "text-white font-medium",
                            inputWrapper: "relative h-14 bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg"
                          }}
                          size="lg"
                          radius="lg"
                          startContent={<Send size={18} className="text-slate-400" />}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="relative group w-full overflow-hidden rounded-2xl shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] animate-gradient"></div>
                      <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black py-5 text-lg flex items-center justify-center gap-3 transition-all group-hover:scale-105">
                        <Send size={22} />
                        <span>ارسال دیدگاه</span>
                      </div>
                    </button>
                  </form>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Sidebar - Right Side (4 cols) - Sticky */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-hide pr-2">
              {/* Featured Article Card */}
              <Card className="group border-2 border-purple-500/30 rounded-3xl bg-slate-900/50 backdrop-blur-xl shadow-2xl shadow-purple-500/20 overflow-hidden animate-fade-in-up">
                <CardBody className="p-0">
                  <div className="relative h-72 overflow-hidden bg-slate-900/70">
                    <img
                      src="/api/placeholder/400/300"
                      alt="Main Article"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950/90" />
                    
                    <div className="absolute bottom-6 right-6 flex flex-wrap gap-2 text-xs" dir="rtl">
                      <div className="bg-slate-950/90 backdrop-blur-xl px-4 py-2 rounded-xl border border-purple-500/30 flex items-center gap-2">
                        <Calendar size={14} className="text-purple-400" />
                        <span className="text-white font-bold">۲۰ آبان ۱۴۰۴</span>
                      </div>
                      <div className="bg-slate-950/90 backdrop-blur-xl px-4 py-2 rounded-xl border border-blue-500/30 flex items-center gap-2">
                        <Clock size={14} className="text-blue-400" />
                        <span className="text-white font-bold">۸ دقیقه</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4" dir="rtl">
                    <Chip 
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold" 
                      size="sm"
                      radius="full"
                    >
                      مقاله پیشنهادی
                    </Chip>
                    
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors leading-tight">
                      مقایسه لپ‌تاپ اپل با ایسوس
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                      در دنیای پیشرفته فناوری امروز، نیاز به ابزارهای هوشمند در زندگی روزمره و حرفه‌ای افزایش یافته است...
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                      <div className="flex items-center gap-2 text-slate-400">
                        <User size={16} />
                        <span className="text-sm font-medium">مدیر سایت</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-400 text-sm">
                        <span className="flex items-center gap-1">
                          <Eye size={14} />
                          ۲.۴K
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle size={14} />
                          ۱۸
                        </span>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Related Articles */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2" dir="rtl">
                  <TrendingUp size={20} className="text-purple-400" />
                  مقالات مرتبط
                </h4>
                {relatedArticles.map((article, index) => (
                  <SidebarCard key={article.id} article={article} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Chat Button */}
      <button className="fixed bottom-8 left-8 group z-50 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 animate-pulse transition-opacity"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 border-2 border-slate-950 rounded-full animate-pulse"></div>
        </div>
      </button>

      <style jsx>{`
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

export default ArticlePage;