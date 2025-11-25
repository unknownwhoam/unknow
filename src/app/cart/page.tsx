'use client';

import React, { useState } from 'react';
import { ShoppingCart, Package, MapPin, CreditCard, X, Plus, Minus, Clock, ArrowRight, Trash2, Gift, Sparkles, Shield, Zap, Tag } from 'lucide-react';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Leonardo AI اشتراک',
      type: 'نوع برنامه(کاربری): (Apprentice)',
      plan: 'پلن اشتراک:ماهانه',
      price: 1394000,
      originalPrice: null,
      quantity: 1,
      isSubscription: true,
      image: '🎨',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      name: 'Cursor AI اشتراک (نسخه Pro & Business)',
      type: 'نوع اشتراک:پرو',
      plan: 'مدت اشتراک:30 روزه',
      price: 1305000,
      originalPrice: 1864285,
      quantity: 1,
      isSubscription: true,
      discount: '30%',
      image: '⚡',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      name: 'Pictory AI اشتراک (تبدیل خودکار متن به ویدیو)🎥',
      type: 'نوع برنامه(کاربری): (Starter)',
      plan: 'پلن اشتراک:ماهانه',
      price: 3724000,
      originalPrice: null,
      quantity: 1,
      isSubscription: true,
      image: '🎬',
      gradient: 'from-orange-500 to-red-500'
    }
  ]);

  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState('');

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const clearCart = () => {
    if (confirm('آیا از حذف همه محصولات اطمینان دارید؟')) {
      setCartItems([]);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = cartItems.reduce((sum, item) => {
    if (item.originalPrice) {
      return sum + (item.originalPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);
  const total = subtotal;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative" dir="rtl">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.01)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        <div className="mb-12 animate-fade-in-up">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-4 rounded-2xl shadow-lg">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400">
                سبد خرید
              </h1>
              <p className="text-gray-400 text-sm mt-2 flex items-center gap-2">
                <Package className="w-4 h-4" />
                {cartItems.length} محصول در سبد شما
              </p>
            </div>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-2 shadow-xl">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <button className="flex-1 min-w-fit group relative overflow-hidden px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold transition-all">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>سبد خرید</span>
                </div>
              </button>
              <button className="flex-1 min-w-fit px-6 py-4 rounded-xl text-gray-400 hover:text-white hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">اطلاعات</span>
              </button>
              <button className="flex-1 min-w-fit px-6 py-4 rounded-xl text-gray-400 hover:text-white hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2">
                <Package className="w-5 h-5" />
                <span className="font-medium">پرداخت</span>
              </button>
              <button className="flex-1 min-w-fit px-6 py-4 rounded-xl text-gray-400 hover:text-white hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2">
                <CreditCard className="w-5 h-5" />
                <span className="font-medium">تکمیل</span>
              </button>
            </div>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-slate-900/50 rounded-3xl mb-6 border-2 border-dashed border-slate-700">
              <ShoppingCart className="w-16 h-16 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">سبد خرید شما خالی است</h2>
            <p className="text-gray-400 mb-8">محصولات مورد علاقه خود را به سبد خرید اضافه کنید</p>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-105">
              مشاهده محصولات
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item, index) => (
                <div 
                  key={item.id} 
                  className="group bg-slate-900/50 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 p-6 border border-slate-800 hover:border-purple-500/50 animate-fade-in-up hover:scale-102"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex gap-6">
                    <div className="relative flex-shrink-0">
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                      <div className={`relative w-28 h-28 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-4xl shadow-lg border-2 border-slate-700 group-hover:scale-110 transition-transform duration-300`}>
                        {item.image}
                      </div>
                      {item.discount && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                          {item.discount}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-white text-lg mb-3 group-hover:text-purple-400 transition-colors line-clamp-2">
                            {item.name}
                          </h3>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-gray-400 bg-slate-800/50 rounded-xl px-3 py-2 w-fit">
                              <Package className="w-4 h-4 text-purple-400" />
                              {item.type}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-400 bg-slate-800/50 rounded-xl px-3 py-2 w-fit">
                              <Clock className="w-4 h-4 text-pink-400" />
                              {item.plan}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="group/btn w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-red-500/20 border border-slate-700 hover:border-red-500/50 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                        >
                          <X className="w-5 h-5 text-gray-400 group-hover/btn:text-red-400 transition-colors" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-800">
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-400 font-medium">تعداد:</span>
                          <div className="flex items-center gap-3 bg-slate-800/50 rounded-2xl p-2 border border-slate-700 shadow-lg">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-10 h-10 rounded-xl bg-slate-900/60 hover:bg-purple-600 hover:border-purple-500 border border-slate-700 flex items-center justify-center transition-all hover:scale-110 shadow-lg group/minus"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-5 h-5 text-gray-300 group-hover/minus:text-white transition-colors" />
                            </button>
                            <span className="font-bold text-white w-12 text-center text-lg">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-10 h-10 rounded-xl bg-slate-900/60 hover:bg-pink-600 hover:border-pink-500 border border-slate-700 flex items-center justify-center transition-all hover:scale-110 shadow-lg group/plus"
                            >
                              <Plus className="w-5 h-5 text-gray-300 group-hover/plus:text-white transition-colors" />
                            </button>
                          </div>
                        </div>
                        <div className="text-left">
                          {item.originalPrice && (
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm text-gray-500 line-through">
                                {item.originalPrice.toLocaleString('fa-IR')}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">تومان</span>
                            <span className="font-black text-2xl text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400">
                              {(item.price * item.quantity).toLocaleString('fa-IR')}
                            </span>
                          </div>
                          {item.isSubscription && (
                            <div className="flex items-center gap-1 text-xs text-purple-400 mt-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-2 py-1 w-fit">
                              <Clock className="w-3 h-3" />
                              <span>اشتراک ماهانه</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button 
                onClick={clearCart}
                className="w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800 hover:border-red-500/50 text-gray-400 hover:text-red-400 font-medium py-4 rounded-2xl transition-all hover:bg-red-500/5 flex items-center justify-center gap-2 group shadow-lg"
              >
                <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                حذف همه محصولات از سبد خرید
              </button>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-800 p-8 sticky top-24 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
                  خلاصه سفارش
                </h2>
                <div className="space-y-6 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      قیمت کل
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">تومان</span>
                      <span className="font-bold text-white">
                        {subtotal.toLocaleString('fa-IR')}
                      </span>
                    </div>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between items-center bg-green-500/10 border border-green-500/30 rounded-2xl p-4">
                      <span className="text-green-400 flex items-center gap-2">
                        <Tag className="w-4 h-4" />
                        تخفیف
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-green-400">تومان</span>
                        <span className="font-bold text-green-400">
                          {discount.toLocaleString('fa-IR')}-
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="border-t-2 border-slate-800 pt-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">مجموع نهایی</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400">تومان</span>
                        <span className="font-black text-3xl text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-400">
                          {total.toLocaleString('fa-IR')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-2xl p-4 flex items-start gap-3">
                    <Shield className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-300 leading-relaxed">
                      هزینه ارسال با توجه به نوع ارسال انتخابی در مرحله بعد محاسبه می‌شود
                    </p>
                  </div>
                </div>
                <button className="relative group w-full mb-6 overflow-hidden rounded-2xl shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] animate-gradient"></div>
                  <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black py-5 transition-all flex items-center justify-center gap-3 group-hover:scale-105">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="text-lg">اقدام به پرداخت</span>
                    <ArrowRight className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                  </div>
                </button>
                <div className="space-y-4 mb-6">
                  <button 
                    onClick={() => setShowCoupon(!showCoupon)}
                    className="w-full bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 hover:border-purple-500/50 text-purple-300 hover:text-purple-200 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-lg"
                  >
                    <Gift className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    کد تخفیف دارم
                    <Sparkles className="w-4 h-4" />
                  </button>
                  {showCoupon && (
                    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 space-y-3 animate-fade-in-up">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="کد تخفیف را وارد کنید"
                        className="w-full bg-slate-900/60 border border-slate-700 focus:border-purple-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                      />
                      <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg">
                        اعمال کد تخفیف
                      </button>
                    </div>
                  )}
                </div>
                <div className="space-y-3 pt-6 border-t border-slate-800">
                  <button className="w-full text-purple-400 hover:text-purple-300 font-medium text-sm py-3 rounded-xl hover:bg-purple-500/10 transition-all flex items-center justify-center gap-2 group">
                    <Package className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    انتقال سبد خرید به فایل
                  </button>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-800 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <div className="w-10 h-10 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5 text-green-400" />
                    </div>
                    <span>پرداخت امن و مطمئن</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <div className="w-10 h-10 bg-blue-500/20 border border-blue-500/30 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-blue-400" />
                    </div>
                    <span>تحویل فوری محصولات</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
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
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hover\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

export default CartPage