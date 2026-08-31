import React, { useState, useEffect } from 'react';
import { ChevronLeft, ShieldCheck, Gauge } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import bmwF30Img from '../assets/images/bmw_f30_m_sedan_1788133413197.jpg';
import bmwF10Img from '../assets/images/bmw_f10_m5_sport_1788133426505.jpg';
import bmwF82Img from '../assets/images/bmw_f82_m4_coupe_1788133437931.jpg';

interface HeroSliderProps {
  onExploreClick: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onExploreClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const slides = [
    {
      titleEnglish: 'BMW F30 ORIGINAL PARTS',
      titleHighlight: 'F-SERIES',
      heading: 'لوازم یدکی و تیونینگ تخصصی BMW سری F',
      description: 'مجموعه قطعات اصلی فابریک آلمان برای اتاق‌های F30, F10, F32, F80 و F82 با ضمانت کتبی اصالت',
      carImage: bmwF30Img,
      badge: 'ضمانت ۱۰۰٪ اورجینال آلمان',
      modelTag: 'BMW F30 / F80 M Sport',
    },
    {
      titleEnglish: 'BMW F10 M PERFORMANCE',
      titleHighlight: 'PERFORMANCE',
      heading: 'نهایت قدرت و وقار با قطعات اورجینال F10',
      description: 'کیت بدنه فابریک M5، سیستم اگزوز، رادیاتور و تعلیق تطبیقی اتاق F10 و F11',
      carImage: bmwF10Img,
      badge: 'کیت اختصاصی M Performance',
      modelTag: 'BMW F10 M5 Sedan',
    },
    {
      titleEnglish: 'BMW F82 M4 GENUINE PARTS',
      titleHighlight: 'PERFORMANCE',
      heading: 'تعلیق و ترمز سرامیکی سری ۴ و M4',
      description: 'دیسک‌های کربن سرامیک، لنت‌های مسابقه‌ای و توربوشارژرهای دوقلوی موتور S55',
      carImage: bmwF82Img,
      badge: 'ارسال فوری با بارکد اصالت',
      modelTag: 'BMW F82 M4 Coupe',
    }
  ];

  const SLIDE_DURATION = 5000; // 5 seconds per slide

  // Automatic timer for e-commerce auto-sliding
  useEffect(() => {
    if (isPaused || isDragging) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [slides.length, isPaused, isDragging, currentSlide]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Drag / Swipe handling using pointer events (works for both mouse drag and touch swipe)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragStartX(e.clientX);
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX !== null) {
      const deltaX = e.clientX - dragStartX;
      const swipeThreshold = 40; // minimum 40px drag to change slide
      
      // In RTL: dragging left (deltaX < 0) advances to next, dragging right (deltaX > 0) goes to prev
      if (deltaX < -swipeThreshold) {
        handleNext();
      } else if (deltaX > swipeThreshold) {
        handlePrev();
      }
    }
    setDragStartX(null);
    setIsDragging(false);
  };

  const handlePointerCancel = () => {
    setDragStartX(null);
    setIsDragging(false);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-5">
      {/* Main Glass Frame Card with BMW M & Emerald Glow */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full rounded-3xl overflow-hidden glass-card border border-white/75 p-6 sm:p-8 lg:p-10 shadow-2xl bg-gradient-to-br from-[#0c3933]/75 via-[#082924]/80 to-[#041c19]/85 backdrop-blur-3xl text-white glow-specular"
      >
        {/* Subtle background ambient light flares */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#00d0b0]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#00766a]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,180,150,0.15),transparent_60%)] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Text & Action Column (Right in RTL) */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-right">
            {/* Top Badge with high contrast & vivid distinction */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00dfbf] via-[#38ef7d] to-[#00dfbf] text-[#03261f] px-4 py-1.5 rounded-full border border-white font-extrabold text-xs sm:text-sm shadow-[0_4px_15px_rgba(0,223,191,0.45)]">
              <ShieldCheck className="w-4 h-4 text-[#03261f] fill-[#03261f]/15 stroke-[2.5]" />
              <span className="tracking-wide">{slide.badge}</span>
            </div>

            {/* Main English Brand Tagline */}
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-black tracking-wider text-white font-mono flex items-center gap-2">
                <span>BMW</span>
                <span className="text-[#00dfbf] bg-clip-text text-transparent bg-gradient-to-r from-[#00dfbf] to-[#71ffea]">
                  {slide.titleHighlight}
                </span>
                <span>PARTS</span>
              </h2>
            </div>

            {/* Persian Heading with smooth fade-in */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={slide.heading}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight min-h-[58px] sm:min-h-[70px]"
              >
                {slide.heading}
              </motion.h1>
            </AnimatePresence>

            {/* Description with smooth transition */}
            <AnimatePresence mode="wait">
              <motion.p
                key={slide.description}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xs sm:text-sm lg:text-base text-[#b4dfd8] leading-relaxed max-w-lg font-light min-h-[44px]"
              >
                {slide.description}
              </motion.p>
            </AnimatePresence>

            {/* CTA Button */}
            <div className="pt-1 flex items-center gap-4 flex-wrap">
              <button
                onClick={onExploreClick}
                className="btn-teal px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-3 shadow-lg group active:scale-95 transition-all relative overflow-hidden"
              >
                {/* Luminous Animated Beacon Orb */}
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00dfbf] opacity-80" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00dfbf] shadow-[0_0_10px_#00dfbf] cta-beacon" />
                </span>

                <span>مشاهده محصولات</span>
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </button>
            </div>

            {/* Slider Progress Bar & Dots */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`transition-all rounded-full h-2.5 ${
                      currentSlide === idx
                        ? 'w-9 bg-[#00dfbf] shadow-[0_0_12px_#00dfbf]'
                        : 'w-2.5 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`اسلاید ${idx + 1}`}
                  />
                ))}
              </div>

              <span className="text-xs text-[#8ce0d4] font-mono font-bold">
                {(currentSlide + 1).toLocaleString('fa-IR')} / {slides.length.toLocaleString('fa-IR')}
              </span>
            </div>
          </div>

          {/* Car Image Visual Column (Left in RTL) with Drag & Swipe */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Interactive Vehicle Card with Drag and Touch Swipe */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              className={`relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[260px] sm:min-h-[320px] max-h-[360px] rounded-2xl overflow-hidden border border-white/40 shadow-[0_15px_35px_rgba(0,0,0,0.5),0_0_25px_rgba(0,223,191,0.25)] bg-[#031714]/90 flex items-center justify-center group touch-pan-y select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              title="برای جابجایی اسلاید، کلیک کرده و به چپ یا راست بکشید"
            >
              {/* Stack of F-series images with smooth cross-fade */}
              {slides.map((s, index) => (
                <img
                  key={index}
                  src={s.carImage}
                  alt={s.modelTag}
                  draggable={false}
                  className={`absolute inset-0 w-full h-full object-cover object-center transform transition-all duration-700 ease-in-out pointer-events-none ${
                    currentSlide === index
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-105 pointer-events-none z-0'
                  }`}
                />
              ))}

              {/* Progress timer bar at Top of Image Frame */}
              <div className="absolute top-3 inset-x-4 z-20 flex gap-1.5 pointer-events-none">
                {slides.map((_, i) => (
                  <div
                    key={i}
                    className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden"
                  >
                    {currentSlide === i && !isPaused && (
                      <motion.div
                        key={`${currentSlide}-${isPaused}`}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                        className="h-full bg-[#00dfbf] shadow-[0_0_8px_#00dfbf]"
                      />
                    )}
                    {currentSlide === i && isPaused && (
                      <div className="h-full w-full bg-[#00dfbf] shadow-[0_0_8px_#00dfbf]" />
                    )}
                    {currentSlide > i && (
                      <div className="h-full w-full bg-[#00dfbf]/70" />
                    )}
                  </div>
                ))}
              </div>

              {/* Drag hint overlay */}
              <div className="absolute top-3 right-4 text-[10px] text-white/70 bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-sm z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                بکشید ↔
              </div>

              {/* Glass overlay reflection */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#021310]/90 via-transparent to-white/10 pointer-events-none z-10" />
              
              {/* BMW F-Series Highlight badge on the car image */}
              <div className="absolute bottom-4 left-4 glass-pill px-3.5 py-1.5 rounded-xl text-[11px] font-bold text-white flex items-center gap-2 shadow-lg border border-white/30 z-20 backdrop-blur-md bg-black/40">
                <Gauge className="w-3.5 h-3.5 text-[#00dfbf]" />
                <span className="font-mono text-[#00dfbf]">{slide.modelTag}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
