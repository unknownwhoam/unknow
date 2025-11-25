'use client';

import React, { useState } from 'react';
import { Card, CardBody, Button, Input, Chip } from '@heroui/react';
import { ArrowLeft, MessageCircle, Sparkles, Shield, Zap, RefreshCw, Phone, Lock, CheckCircle2, Star } from 'lucide-react';
import Link from 'next/link';

const LoginPage = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaQuestion, setCaptchaQuestion] = useState('۵ + ۴');
  const [captchaAnswer] = useState('9');

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    setCaptchaQuestion(`${num1} + ${num2}`);
    setCaptcha('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempted', { phoneNumber, captcha });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950/80 via-slate-900/80 to-slate-950/80 text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-linear-to-r from-purple-600/30 to-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-linear-to-r from-pink-600/30 to-purple-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-linear-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"></div>
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      <Card className="w-full max-w-md mb-20 border-2 rounded-3xl border-purple-500/30 bg-slate-950/10 backdrop-blur-2xl shadow-2xl shadow-purple-500/20 animate-fade-in-up overflow-hidden">
        <div className="absolute inset-0 bg-size-[200%_auto] opacity-20 animate-gradient pointer-events-none"></div>
        <CardBody className="p-8 lg:p-10 relative z-10">
          <div className="text-center mb-10" dir="rtl">
            <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <Sparkles size={14} className="text-purple-400 animate-spin-slow" />
              <span className="text-xs text-purple-300 font-medium">ورود به حساب کاربری</span>
            </div>
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
                <div className="relative w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl border-2 border-purple-400/50">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            <h1 className="text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 mb-3 animate-gradient bg-[length:200%_auto]">
              خوش آمدید
            </h1>
            <p className="text-slate-400 text-sm">لطفا برای ادامه وارد شوید</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
            <div className="space-y-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <label className="block text-sm font-bold text-slate-200 mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400" />
                شماره موبایل
              </label>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-30 transition-opacity"></div>
                <Input
                  type="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  classNames={{
                    input: "text-center text-lg tracking-wider text-white font-bold",
                    inputWrapper: "relative h-16 bg-slate-900/60 border-2 border-slate-700/50 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg group-focus-within:shadow-purple-500/20 transition-all"
                  }}
                  size="lg"
                  radius="lg"
                  dir="ltr"
                  startContent={
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-2">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                  }
                />
              </div>
            </div>

            <div className="space-y-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <label className="block text-sm font-bold text-slate-200 mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-pink-400" />
                کد امنیتی
              </label>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative h-16 bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-purple-900/50 rounded-2xl flex items-center justify-center border-2 border-purple-500/30 backdrop-blur-sm shadow-lg">
                    <span className="text-3xl font-black text-white tracking-wider">
                      {captchaQuestion} = ?
                    </span>
                  </div>
                </div>
                <Button
                  isIconOnly
                  variant="flat"
                  onClick={generateCaptcha}
                  type="button"
                  className="h-16 w-16 bg-slate-900/60 hover:bg-slate-800/80 text-purple-300 hover:text-purple-200 border-2 border-slate-700/50 hover:border-purple-500/50 transition-all shadow-lg hover:scale-110 group"
                  radius="lg"
                >
                  <RefreshCw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
                </Button>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-30 transition-opacity"></div>
                <Input
                  type="text"
                  placeholder="پاسخ را وارد کنید"
                  value={captcha}
                  onChange={(e) => setCaptcha(e.target.value)}
                  classNames={{
                    input: "text-center text-white font-bold text-lg",
                    inputWrapper: "relative h-14 bg-slate-900/60 border-2 border-slate-700/50 hover:border-purple-500/50 focus-within:border-purple-500 shadow-lg group-focus-within:shadow-purple-500/20 transition-all"
                  }}
                  radius="lg"
                  startContent={
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-2">
                      <Lock className="w-4 h-4 text-white" />
                    </div>
                  }
                />
              </div>
            </div>

            <Link href='/account'>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <button
                  type="submit"
                  className="relative group w-full overflow-hidden rounded-2xl shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] animate-gradient"></div>
                  <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-black h-16 text-lg flex items-center justify-center gap-3 transition-all group-hover:scale-105">
                    <span>ادامه</span>
                    <ArrowLeft size={22} className="group-hover:-translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </Link>

            <div className="text-center space-y-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <p className="text-xs text-slate-400 leading-relaxed">
                ورود و عضویت شما به معنای پذیرش{' '}
                <Link href="/terms" className="text-purple-400 hover:text-purple-300 hover:underline transition-colors font-medium">
                  شرایط و قوانین
                </Link>{' '}
                است.
              </p>
              <div className="flex items-center justify-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-8 h-8 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-green-400" />
                  </div>
                  <span>امن</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-8 h-8 bg-blue-500/20 border border-blue-500/30 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-blue-400" />
                  </div>
                  <span>سریع</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-8 h-8 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  </div>
                  <span>مطمئن</span>
                </div>
              </div>
            </div>
          </form>
        </CardBody>
      </Card>

      <div className="fixed bottom-8 left-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative flex items-center gap-3 bg-slate-950/80 backdrop-blur-xl border-2 border-slate-700/50 group-hover:border-purple-500/50 px-5 py-3 rounded-2xl shadow-2xl transition-all group-hover:scale-105">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-lg opacity-50"></div>
              <div className="relative w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-right" dir="rtl">
              <p className="text-sm font-black text-white">آسا پلاس</p>
              <p className="text-xs text-slate-400">خدمات دیجیتال پیشرو</p>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 space-y-3 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <div className="group bg-slate-950/80 backdrop-blur-xl border border-slate-700/50 hover:border-purple-500/50 rounded-2xl px-4 py-3 shadow-lg transition-all hover:scale-105 cursor-pointer">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="font-medium">رتبه ۵.۰ از کاربران</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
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
          animation: float 15s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-gradient {
          animation: gradient 8s ease infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LoginPage