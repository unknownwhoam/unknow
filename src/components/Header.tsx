'use client';

import React, { useState, useEffect } from 'react';
import { 
  Button, 
  Badge,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from '@heroui/react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Heart, 
  Gift,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  Zap,
  Crown,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      href: '/products', 
      label: 'محصولات', 
      icon: Gift,
      badge: 'جدید',
      badgeColor: 'from-green-500 to-emerald-500'
    },
    { 
      href: '/blog', 
      label: 'مقاله ها', 
      icon: TrendingUp,
    },
    { 
      href: '/contact', 
      label: 'تماس با ما', 
      icon: MessageCircle,
    },
  ];

  return (
    <>
      <header 
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'backdrop-blur-2xl bg-slate-950/95 shadow-2xl shadow-purple-500/10 border-b-2 border-purple-500/20' 
            : 'backdrop-blur-xl bg-slate-950/80 border-b border-slate-800'
        }`}
      >
        {/* Top Banner - Optional */}
        {/* <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] animate-gradient">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-2 py-2 text-white text-sm font-medium" dir="rtl">
              <Zap size={16} className="fill-white animate-pulse" />
              <span>تخفیف ویژه تا ۵۰٪ برای کاربران جدید!</span>
              <Sparkles size={16} className="animate-pulse" />
            </div>
          </div>
        </div> */}

        {/* Main Header */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Logo and Brand */}
            <div className="flex items-center gap-8">
              <Link href='/'>
                <div className="flex items-center gap-3 group cursor-pointer">
                  {/* Animated Logo */}
                  <div className="relative">
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    
                    {/* Logo Container */}
                    <div className="relative w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                      <Sparkles className="w-6 h-6 text-white animate-pulse" />
                      
                      {/* Corner Decorations */}
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                    </div>
                  </div>
                  
                  {/* Brand Name */}
                  <div className="hidden sm:block">
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-[length:200%_auto] animate-gradient">
                      AsaPlus
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Crown size={10} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-[10px] text-gray-400 font-medium">پلتفرم خرید هوشمند</span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-2">
                {navItems.map((item, index) => (
                  <Link key={index} href={item.href}>
                    <Button 
                      variant="light" 
                      className="text-gray-300 hover:text-white hover:bg-slate-800/50 transition-all duration-300 group relative"
                      startContent={<item.icon size={18} className="group-hover:scale-110 transition-transform" />}
                    >
                      {item.label}
                      
                      {/* Badge */}
                      {item.badge && (
                        <span className={`absolute -top-1 -right-1 bg-gradient-to-r ${item.badgeColor} text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md animate-pulse`}>
                          {item.badge}
                        </span>
                      )}
                    </Button>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-4">
              <Input
                placeholder="جستجو برای محصولات..."
                endContent={
                  <Button
                    isIconOnly
                    size="sm"
                    // className="bg-linear-to-r from-purple-600 to-pink-600 text-white"
                    radius="lg"
                  >
                    <Search size={18} />
                  </Button>
                }
                classNames={{
                  base: "max-w-full",
                  mainWrapper: "h-full",
                  input: "text-sm text-white placeholder:text-gray-400",
                  inputWrapper: "h-12 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 data-[hover=true]:bg-slate-800 group-data-[focus=true]:bg-slate-800 group-data-[focus=true]:border-purple-500/50 transition-all duration-300",
                }}
                size="lg"
                dir="rtl"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Wishlist */}
              <Button
                isIconOnly
                variant="flat"
                className="bg-slate-800/50 text-gray-300 hover:text-pink-400 hover:bg-slate-800 rounded-xl transition-all duration-300 hover:scale-110 relative group hidden sm:flex"
              >
                <Heart size={20} className="group-hover:fill-pink-400 transition-all" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-pink-500 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              </Button>
              
              {/* Cart */}
              <Link href='/cart'>
                <div className="relative group">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                  
                  <Badge 
                    content="۳" 
                    color="danger" 
                    shape="circle"
                    classNames={{
                      badge: "flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-500 border-2 border-slate-900 animate-pulse"
                    }}
                  >
                    <Button
                      isIconOnly
                      variant="flat"
                      className="relative bg-slate-800/50 text-gray-300 hover:text-white hover:bg-slate-800 rounded-xl transition-all duration-300 hover:scale-110"
                    >
                      <ShoppingCart size={20} />
                    </Button>
                  </Badge>
                </div>
              </Link>

              {/* Login Button */}
              <Link href='/login' className="hidden sm:block">
                <Button
                  variant="flat"
                  className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] text-white font-bold px-6 h-11 rounded-xl shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 transition-all duration-300 animate-gradient"
                  startContent={<User size={20} />}
                >
                  ورود / ثبت نام
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                isIconOnly
                variant="flat"
                className="lg:hidden bg-slate-800/50 text-gray-300 hover:text-white hover:bg-slate-800 rounded-xl transition-all duration-300"
                onPress={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Search - Below Header */}
        <div className="md:hidden border-t border-slate-800 bg-slate-900/50 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-3">
            <Input
              placeholder="جستجو..."
              endContent={<Search className="text-gray-400" size={18} />}
              classNames={{
                input: "text-sm text-white placeholder:text-gray-400",
                inputWrapper: "h-10 rounded-lg bg-slate-800/50 border border-slate-700",
              }}
              dir="rtl"
            />
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden animate-fade-in">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          {/* Menu Content */}
          <div className="absolute top-[180px] right-0 left-0 bg-slate-900 border-t border-slate-800 shadow-2xl animate-slide-down" dir="rtl">
            <div className="container mx-auto px-4 py-6">
              <nav className="space-y-2">
                {navItems.map((item, index) => (
                  <Link key={index} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant="light"
                      className="w-full justify-start text-gray-300 hover:text-white hover:bg-slate-800/50 h-12"
                      startContent={<item.icon size={20} />}
                    >
                      {item.label}
                      {item.badge && (
                        <span className={`mr-auto bg-gradient-to-r ${item.badgeColor} text-white text-xs font-bold px-2 py-1 rounded-md`}>
                          {item.badge}
                        </span>
                      )}
                    </Button>
                  </Link>
                ))}
              </nav>

              {/* Mobile Login */}
              <Link href='/login' onClick={() => setIsMobileMenuOpen(false)}>
                <Button
                  variant="flat"
                  className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold h-12 rounded-xl"
                  startContent={<User size={20} />}
                >
                  ورود / ثبت نام
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-down {
          from { 
            opacity: 0;
            transform: translateY(-20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-gradient {
          animation: gradient 8s ease infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Header;