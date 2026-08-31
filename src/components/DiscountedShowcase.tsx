import React, { useState, useEffect, useRef } from 'react';
import { Timer, ShoppingCart, ChevronLeft, ChevronRight, Sparkles, CheckCircle2, Flame, Eye, Star } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { Product } from '../types';

interface DiscountedShowcaseProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const DiscountedShowcase: React.FC<DiscountedShowcaseProps> = ({
  products,
  onAddToCart,
  onQuickView,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 40 });

  // Filter only discounted products or use all provided
  const showcaseProducts = products.length > 0 ? products : [];
  const total = showcaseProducts.length || 1;

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Automatic page-flip interval (5 seconds)
  useEffect(() => {
    if (isPaused || isDragging || total <= 1) return;
    const interval = setInterval(() => {
      setDirection('next');
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, isDragging, total]);

  const handleNext = () => {
    setDirection('next');
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection('prev');
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const formatNum = (num: number) => {
    return num.toString().padStart(2, '0');
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR');
  };

  // Helper to get card product by relative offset
  const getProductAtOffset = (offset: number) => {
    const index = (activeIndex + offset + total) % total;
    return { product: showcaseProducts[index], index };
  };

  const currentItem = getProductAtOffset(0);
  const nextItem = getProductAtOffset(1);
  const prevItem = getProductAtOffset(-1);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-10 mb-6 select-none">
      {/* Top Header with Glowing Icon & Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-emerald-900/10 dark:border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#00dfbf] to-[#00766a] flex items-center justify-center shadow-[0_0_20px_rgba(0,223,191,0.5)] border border-white/60">
            <Flame className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#04332c] dark:text-white tracking-tight">
                پیشنهادات شگفت‌انگیز
              </h2>
              <span className="bg-[#00dfbf] text-[#03261f] text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-full border border-white shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3 fill-current" />
                <span>تخفیف ویژه BMW</span>
              </span>
            </div>
          </div>
        </div>

        {/* Prev / Next controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handlePrev();
            }}
            className="w-9 h-9 rounded-xl bg-white/60 dark:bg-black/40 hover:bg-[#00dfbf] hover:text-[#03261f] text-[#03261f] dark:text-white border border-[#00dfbf]/40 flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
            title="پیشنهاد قبلی"
            aria-label="قبلی"
          >
            <ChevronRight className="w-5 h-5 pointer-events-none" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleNext();
            }}
            className="w-9 h-9 rounded-xl bg-white/60 dark:bg-black/40 hover:bg-[#00dfbf] hover:text-[#03261f] text-[#03261f] dark:text-white border border-[#00dfbf]/40 flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
            title="پیشنهاد بعدی"
            aria-label="بعدی"
          >
            <ChevronLeft className="w-5 h-5 pointer-events-none" />
          </button>
        </div>
      </div>

      {/* 3D Stack Card Stage */}
      <div
        className="relative w-full py-6 flex items-center justify-center overflow-visible select-none"
        style={{ perspective: '1200px' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Ambient Neon Spotlight in Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-64 bg-[#00dfbf]/20 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* 3D Deck Presentation */}
        <div className="relative w-full max-w-4xl h-[420px] sm:h-[440px] flex items-center justify-center">
          {/* Background Right Card (Next in RTL) */}
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute w-[290px] sm:w-[320px] md:w-[340px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer transition-all duration-500 opacity-65 hover:opacity-90"
            style={{
              transform: 'translateX(68%) translateZ(-130px) rotateY(16deg) scale(0.86)',
              transformStyle: 'preserve-3d',
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.45) 0%, rgba(71, 137, 110, 0.55) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 0 15px rgba(0, 223, 191, 0.2)',
              zIndex: 10,
            }}
          >
            <ProductCardContent product={prevItem.product} />
          </div>

          {/* Background Left Card (Prev in RTL) */}
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleNext();
            }}
            className="absolute w-[290px] sm:w-[320px] md:w-[340px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer transition-all duration-500 opacity-65 hover:opacity-90"
            style={{
              transform: 'translateX(-68%) translateZ(-130px) rotateY(-16deg) scale(0.86)',
              transformStyle: 'preserve-3d',
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.45) 0%, rgba(71, 137, 110, 0.55) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 0 15px rgba(0, 223, 191, 0.2)',
              zIndex: 10,
            }}
          >
            <ProductCardContent product={nextItem.product} />
          </div>

          {/* Active Front Interactive Drag Card with Directional 3D Slide & Wrap Animation */}
          <AnimatePresence mode="popLayout" custom={direction}>
            <InteractiveCard
              key={currentItem.product.id}
              product={currentItem.product}
              direction={direction}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              formatPrice={formatPrice}
              onSwipeLeft={() => {
                handleNext();
              }}
              onSwipeRight={() => {
                handlePrev();
              }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Countdown Timer Bar */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
        <div className="inline-flex items-center gap-3.5 px-6 py-2.5 rounded-2xl bg-white/40 dark:bg-black/50 backdrop-blur-xl border border-[#00dfbf]/50 shadow-[0_8px_25px_rgba(0,0,0,0.15),0_0_20px_rgba(0,223,191,0.25)]">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-[#04332c] dark:text-white">
            <Timer className="w-4 h-4 text-[#00dfbf] animate-spin" style={{ animationDuration: '8s' }} />
            <span>زمان باقی‌مانده تا پایان پیشنهادها:</span>
          </div>

          {/* Digital Timer Digits */}
          <div className="flex items-center gap-1.5 font-mono text-sm sm:text-base font-black">
            <div className="bg-[#021f1a] text-[#00dfbf] px-2.5 py-1 rounded-xl border border-[#00dfbf]/40 shadow-inner">
              {formatNum(timeLeft.seconds)}
            </div>
            <span className="text-[#00dfbf] font-bold animate-pulse">:</span>
            <div className="bg-[#021f1a] text-[#00dfbf] px-2.5 py-1 rounded-xl border border-[#00dfbf]/40 shadow-inner">
              {formatNum(timeLeft.minutes)}
            </div>
            <span className="text-[#00dfbf] font-bold animate-pulse">:</span>
            <div className="bg-[#021f1a] text-[#00dfbf] px-2.5 py-1 rounded-xl border border-[#00dfbf]/40 shadow-inner">
              {formatNum(timeLeft.hours)}
            </div>
          </div>
        </div>

        {/* Dynamic Flip Progress Dots */}
        <div className="flex items-center gap-1.5 bg-black/20 dark:bg-black/40 backdrop-blur-md px-3 py-2 rounded-full border border-white/20">
          {showcaseProducts.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setDirection(i > activeIndex ? 'next' : 'prev');
                setActiveIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? 'w-6 bg-[#00dfbf] shadow-[0_0_8px_#00dfbf]'
                  : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`محصول ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Sub-component for interactive front card using genuine Motion drag & 3D rotation
interface InteractiveCardProps {
  product: Product;
  direction: 'next' | 'prev';
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
  formatPrice: (price: number) => string;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

const InteractiveCard: React.FC<InteractiveCardProps> = ({
  product,
  direction,
  onAddToCart,
  onQuickView,
  formatPrice,
  onSwipeLeft,
  onSwipeRight,
  onDragStart,
  onDragEnd,
}) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-18, 0, 18]);
  const opacity = useTransform(x, [-280, -180, 0, 180, 280], [0, 0.95, 1, 0.95, 0]);
  const isDraggingRef = useRef(false);

  // When direction is 'next' (moving to next item in RTL), the outgoing card slides toward the left side behind the left card.
  // When direction is 'prev', the outgoing card slides toward the right side behind the right card.
  const exitX = direction === 'next' ? '-75%' : '75%';
  const exitRotateY = direction === 'next' ? -26 : 26;
  const initialX = direction === 'next' ? '70%' : '-70%';
  const initialRotateY = direction === 'next' ? 20 : -20;

  return (
    <motion.div
      style={{
        x,
        rotate,
        opacity,
        zIndex: 30,
        transformStyle: 'preserve-3d',
        background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.45) 0%, rgba(71, 137, 110, 0.55) 100%)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1.5px solid rgba(0, 223, 191, 0.9)',
        boxShadow: '0 20px 45px -10px rgba(0, 0, 0, 0.35), 0 0 35px rgba(0, 223, 191, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.6)',
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragStart={() => {
        isDraggingRef.current = true;
        onDragStart();
      }}
      onDragEnd={(e, { offset, velocity }) => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
        onDragEnd();
        const swipe = offset.x;
        if (swipe < -60 || velocity.x < -300) {
          onSwipeLeft();
        } else if (swipe > 60 || velocity.x > 300) {
          onSwipeRight();
        }
      }}
      initial={{
        x: initialX,
        scale: 0.86,
        opacity: 0.6,
        rotateY: initialRotateY,
        z: -120,
      }}
      animate={{
        x: 0,
        scale: 1,
        opacity: 1,
        rotateY: 0,
        z: 0,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 25,
          mass: 0.8,
        },
      }}
      exit={{
        x: exitX,
        scale: 0.82,
        opacity: 0,
        rotateY: exitRotateY,
        z: -160,
        transition: {
          duration: 0.38,
          ease: [0.32, 0, 0.67, 0],
        },
      }}
      className="absolute w-[290px] sm:w-[320px] md:w-[340px] rounded-3xl p-4 sm:p-5 flex flex-col justify-between cursor-grab active:cursor-grabbing select-none"
    >
      {/* 3D Glass Surface Shimmer Glint */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* Top Row: Glowing Discount Badge & Warranty Tag */}
      <div className="flex items-center justify-between mb-3 z-10">
        <div className="flex items-center gap-1.5">
          <span className="bg-gradient-to-r from-[#ff3355] to-[#ff6b3d] text-white text-xs sm:text-sm font-black px-2.5 py-1 rounded-xl shadow-[0_0_12px_rgba(255,51,85,0.5)] flex items-center gap-1 border border-white/40">
            <Flame className="w-3.5 h-3.5 fill-current" />
            <span>%{product.discountPercent ? product.discountPercent.toLocaleString('fa-IR') : '۲۵'}</span>
          </span>
          <span className="text-[11px] font-bold text-white bg-black/30 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/20">
            تخفیف شگفت‌انگیز
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#022e26] border border-[#00dfbf]/70 px-2 py-0.5 rounded-lg text-[10px] font-extrabold text-[#00dfbf] shadow-sm">
          <CheckCircle2 className="w-3 h-3 text-[#00dfbf]" />
          <span>اصلی آلمان</span>
        </div>
      </div>

      {/* Product Image on Pure White Illuminated Pedestal */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          if (isDraggingRef.current) return;
          onQuickView(product);
        }}
        className="relative w-full aspect-[4/3] rounded-2xl bg-white border border-white/90 p-3 sm:p-4 flex items-center justify-center shadow-[inset_0_2px_8px_rgba(0,0,0,0.06),0_6px_20px_rgba(0,223,191,0.2)] overflow-hidden group/img cursor-pointer mb-3"
      >
        <div className="absolute inset-0 bg-radial from-[#00dfbf]/10 via-transparent to-transparent pointer-events-none" />
        
        <img
          src={product.image}
          alt={product.title}
          draggable={false}
          className="w-full h-full object-contain transform group-hover/img:scale-108 transition-transform duration-500 pointer-events-none"
          loading="lazy"
        />

        {/* Quick View Floating Lens Overlay */}
        <div className="absolute inset-0 bg-[#04635c]/25 backdrop-blur-[2px] opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-bold pointer-events-none">
          <Eye className="w-4 h-4 text-[#00dfbf]" />
          <span>مشاهده سریع</span>
        </div>
      </div>

      {/* Product Information */}
      <div className="text-right mb-3 z-10">
        <h3
          onClick={(e) => {
            e.stopPropagation();
            if (isDraggingRef.current) return;
            onQuickView(product);
          }}
          title={product.title}
          className="text-xs sm:text-sm font-extrabold text-white line-clamp-2 h-10 leading-5 cursor-pointer hover:text-[#00dfbf] transition-colors"
        >
          {product.title}
        </h3>

        <div className="flex items-center justify-between text-[11px] mt-1.5 font-medium">
          <span className="text-white/95 font-semibold">
            مناسب: <b className="text-[#00dfbf] font-extrabold">{product.carModel}</b>
          </span>
          <div className="flex items-center gap-1 text-[#f5a623]">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-white">{product.rating.toLocaleString('fa-IR')}</span>
          </div>
        </div>
      </div>

      {/* Price & Action Row */}
      <div className="pt-2.5 border-t border-white/40 flex items-center justify-between gap-2 z-10">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (isDraggingRef.current) return;
            onAddToCart(product);
          }}
          className="btn-teal px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md hover:shadow-[0_0_15px_#00dfbf] active:scale-95 transition-all cursor-pointer"
          title="افزودن به سبد خرید"
          aria-label="خرید"
        >
          <ShoppingCart className="w-3.5 h-3.5 text-white pointer-events-none" />
          <span className="pointer-events-none">خرید شگفت‌انگیز</span>
        </button>

        <div className="text-left flex flex-col items-end">
          {product.originalPrice && (
            <span className="text-[11px] text-white/70 line-through font-medium">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <div className="text-xs sm:text-sm font-black text-white flex items-center gap-0.5">
            <span className="text-sm sm:text-base text-[#00dfbf] font-black">{formatPrice(product.price)}</span>
            <span className="text-[10px] font-medium text-white/85">تومان</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Static content for side background cards
const ProductCardContent: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <span className="bg-[#ff3355] text-white text-xs font-black px-2 py-0.5 rounded-lg">
          %{product.discountPercent ? product.discountPercent.toLocaleString('fa-IR') : '۲۰'}
        </span>
        <span className="text-[10px] text-white/80 font-bold">{product.carModel}</span>
      </div>

      <div className="relative w-full aspect-[4/3] rounded-2xl bg-white/90 p-3 flex items-center justify-center mb-3">
        <img
          src={product.image}
          alt={product.title}
          draggable={false}
          className="w-full h-full object-contain pointer-events-none"
        />
      </div>

      <div className="text-right">
        <h4 className="text-xs font-bold text-white line-clamp-1">{product.title}</h4>
        <span className="text-xs font-black text-[#00dfbf] mt-1 block">
          {product.price.toLocaleString('fa-IR')} تومان
        </span>
      </div>
    </>
  );
};
