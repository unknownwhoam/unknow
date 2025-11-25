'use client';

import React from 'react';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { PurchaseBox } from '@/components/products/detail/PurchaseBox';
import { ProductInfo } from '@/components/products/detail/ProductInfo';
import { ReviewSection } from '@/components/products/detail/ReviewSection';
import { SpecificationsTab } from '@/components/products/detail/SpecificationsTab';
import { SimilarProducts } from '@/components/products/detail/SimilarProducts';
// import { ProductInfo } from './ProductInfo';
// import { PurchaseBox } from './PurchaseBox';
// import { ReviewSection } from './ReviewSection';
// import { SpecificationsTab } from './SpecificationsTab';
// import { SimilarProducts } from './SimilarProducts';

// Styles
const styles = `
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
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  @keyframes float-slow {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-30px); }
  }
  
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
  }
  
  .animate-float {
    animation: float 8s ease-in-out infinite;
  }
  
  .animate-float-slow {
    animation: float-slow 12s ease-in-out infinite;
  }
  
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

const ProductDetail = () => {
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

      <main className="relative mx-auto max-w-7xl px-4 py-12 space-y-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm animate-fade-in-up" dir="rtl">
          <Link href="/" className="text-gray-400 hover:text-purple-400 transition-colors">
            خانه
          </Link>
          <ChevronLeft size={16} className="text-gray-600" />
          <Link href="/products" className="text-gray-400 hover:text-purple-400 transition-colors">
            محصولات
          </Link>
          <ChevronLeft size={16} className="text-gray-600" />
          <span className="text-white font-medium">Trae AI</span>
        </div>

        <section className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <ProductInfo />
          <PurchaseBox />
        </section>

        <section className="space-y-12">
          <ReviewSection />
          <SpecificationsTab />
        </section>

        <section>
          <SimilarProducts />
        </section>
      </main>
      <style jsx>{styles}</style>
    </div>
  );
};



export default ProductDetail