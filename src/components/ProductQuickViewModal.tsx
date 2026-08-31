import React, { useState, useEffect } from 'react';
import { X, Heart, ShoppingCart, ShieldCheck, CheckCircle, Car, Tag, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}) => {
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    if (product) {
      setLoadProgress(15);
      const t1 = setTimeout(() => setLoadProgress(70), 120);
      const t2 = setTimeout(() => setLoadProgress(100), 300);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    } else {
      setLoadProgress(0);
    }
  }, [product]);

  if (!product) return null;

  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Deep Glass Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Glassmorphic Modal Card */}
      <div className="relative z-50 w-full max-w-2xl bg-white/85 dark:bg-[#07241e]/90 backdrop-blur-2xl rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3),0_0_30px_rgba(4,99,92,0.15)] border border-white/80 dark:border-emerald-500/20 p-6 sm:p-8 text-right overflow-hidden transition-all duration-300">
        
        {/* Emerald Loading Progress Bar at the Top */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-black/5 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#04635c] via-[#00dfbf] to-[#04635c] transition-all duration-500 ease-out relative shadow-[0_0_12px_#00dfbf]"
            style={{ width: `${loadProgress}%` }}
          >
            <span className="absolute left-0 top-0 bottom-0 w-3 bg-white/80 blur-xs animate-pulse" />
          </div>
        </div>

        {/* Top Status Header Badge */}
        <div className="flex items-center justify-between mb-2 pt-1 text-[11px] text-[#04635c] dark:text-[#00dfbf] font-bold">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-[#00dfbf]" style={{ animationDuration: '4s' }} />
            <span>بارگذاری جزئیات فنی و بررسی لحظه‌ای انبار:</span>
            <span className="font-mono">{loadProgress}%</span>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 flex items-center justify-center text-[#0a2e29] dark:text-white transition-colors"
            aria-label="بستن"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center mt-2">
          {/* Product Image Stage */}
          <div className="relative w-full aspect-square rounded-2xl bg-white border border-white/80 dark:border-emerald-900/30 p-6 flex items-center justify-center shadow-inner group">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
            {product.discountPercent && (
              <span className="absolute top-4 right-4 bg-[#fa4248] text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                %{product.discountPercent.toLocaleString('fa-IR')} تخفیف
              </span>
            )}
          </div>

          {/* Details */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#04635c]/15 text-[#04635c] dark:text-[#00dfbf] text-xs font-bold border border-[#04635c]/20">
              <ShieldCheck className="w-4 h-4" />
              <span>{product.warranty}</span>
            </div>

            <h2 className="text-base sm:text-lg font-black text-[#082b26] dark:text-white leading-snug">
              {product.title}
            </h2>

            <div className="space-y-2 text-xs text-[#204e46] dark:text-emerald-100/90">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#04635c] dark:text-[#00dfbf]" />
                <span>کد قطعه: <strong className="font-mono text-[#0a2e29] dark:text-white">{product.code}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-[#04635c] dark:text-[#00dfbf]" />
                <span>سازگاری: <strong className="text-[#0a2e29] dark:text-white">{product.carModel}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>موجود در انبار مرکزی بازرگانی نجفی</span>
              </div>
            </div>

            {/* Price Box with smooth transition */}
            <div className="bg-white/80 dark:bg-emerald-950/40 p-4 rounded-2xl border border-white/60 dark:border-emerald-800/30 transition-all duration-300">
              <div className="text-xs text-gray-500 dark:text-gray-300 mb-1">قیمت نهایی با احتساب تخفیف:</div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl font-black text-[#04635c] dark:text-[#00dfbf] transition-all duration-300">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs font-bold text-gray-600 dark:text-gray-300">تومان</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="btn-teal flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition-all"
              >
                {/* Luminous Animated Beacon Orb */}
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00dfbf] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00dfbf] shadow-[0_0_8px_#00dfbf] cta-beacon" />
                </span>
                <ShoppingCart className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </button>

              <button
                onClick={() => onToggleFavorite(product.id)}
                className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all ${
                  isFavorite
                    ? 'bg-[#fa4248] text-white border-transparent'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 dark:bg-white/10 dark:text-white dark:border-white/10'
                }`}
                title="نشان کردن"
                aria-label="نشان کردن"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
