import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, ChevronLeft, Send } from 'lucide-react';
import { AnimatedBmwRoad } from './AnimatedBmwRoad';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 w-full relative z-10 border-t border-white/20 bg-gradient-to-b from-[#134940]/40 via-[#0d342d]/80 to-[#071f1b]/95 text-[#b9dfd8] backdrop-blur-xl">
      {/* Top Support Banner Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-white">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#00dfbf]" />
            <span>تلفن پشتیبانی و مشاوره: ۰۲۱-۸۸۹۹۰۰۱۱</span>
          </div>
          <span className="text-white/20 hidden sm:inline">|</span>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#00dfbf]" />
            <span>ساعت پاسخگویی: ۸:۳۰ الی ۲۱:۰۰</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-[#81ecdd] bg-white/10 px-4 py-2 rounded-xl border border-white/15">
          <ShieldCheck className="w-4 h-4 text-[#00dfbf]" />
          <span>ضمانت بازگشت وجه تا ۷ روز در صورت عدم تطابق</span>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-right text-xs sm:text-sm">
        {/* Brand & About (Cols 5) */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border-2 border-white/80 overflow-hidden relative shadow bg-black/90 p-0.5">
              <div className="w-full h-full rounded-full border border-black/30 grid grid-cols-2 grid-rows-2 overflow-hidden">
                <div className="bg-[#0066b1]"></div>
                <div className="bg-white"></div>
                <div className="bg-white"></div>
                <div className="bg-[#0066b1]"></div>
              </div>
            </div>
            <div className="font-extrabold text-base text-white tracking-wide">
              بازرگانی نجفی - واردات مستقیم قطعات BMW
            </div>
          </div>

          <p className="text-xs text-[#a0cfc7] leading-relaxed font-light">
            مجموعه بازرگانی نجفی با بیش از ۱۵ سال سابقه تخصصی در واردات و تامین قطعات یدکی اصلی ب ام و، انواع لوازم موتوری، گیربکس، بدنه، تعلیق و مصرفی را با ضمانت اصالت، شماره شاسی و سریع‌ترین زمان ارسال در اختیار مشتریان گرامی قرار می‌دهد.
          </p>

          <div className="space-y-1.5 text-xs text-[#8ebfb7] pt-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#00dfbf] shrink-0" />
              <span>تهران، خیابان امیرکبیر، مجتمع تخصصی لوازم یدکی خودرو، پلاک ۱۱۴</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#00dfbf] shrink-0" />
              <span>info@najafiautoparts.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links (Cols 2) */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="font-bold text-white text-sm border-r-2 border-[#00dfbf] pr-2.5">
            دسترسی سریع
          </h4>
          <ul className="space-y-2 text-xs text-[#95c9c0]">
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> صفحه نخست</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> لیست محصولات</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> پیشنهادات ویژه</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> پیگیری مرسوله</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> مجله و مقالات</a></li>
          </ul>
        </div>

        {/* Categories (Cols 2) */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="font-bold text-white text-sm border-r-2 border-[#00dfbf] pr-2.5">
            دسته‌بندی‌های برتر
          </h4>
          <ul className="space-y-2 text-xs text-[#95c9c0]">
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> لوازم موتوری BMW</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> دیسک و ترمز M Power</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> سیستم تعلیق تطبیقی</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> فیلترها و روغن اصلی</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1"><ChevronLeft className="w-3 h-3 text-[#00dfbf]" /> چراغ‌ها و روشنایی لیزری</a></li>
          </ul>
        </div>

        {/* Newsletter & Badges (Cols 3) */}
        <div className="lg:col-span-3 space-y-3.5">
          <h4 className="font-bold text-white text-sm border-r-2 border-[#00dfbf] pr-2.5">
            عضویت در خبرنامه تخفیف‌ها
          </h4>
          <p className="text-xs text-[#8ebfb7] font-light">
            از جدیدترین محموله‌های وارداتی و کدهای تخفیف اختصاصی باخبر شوید:
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert('ایمیل یا شماره شما با موفقیت در خبرنامه ثبت شد.'); }} className="relative flex items-center">
            <input
              type="text"
              placeholder="شماره موبایل یا ایمیل شما..."
              className="w-full bg-white/10 border border-white/20 rounded-xl py-2.5 pr-3 pl-10 text-xs text-white placeholder-[#72a79e] outline-none focus:border-[#00dfbf]"
            />
            <button
              type="submit"
              className="absolute left-1 w-8 h-8 rounded-lg bg-[#04635c] hover:bg-[#057a71] text-white flex items-center justify-center transition-colors"
              aria-label="عضویت"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="pt-2 flex items-center justify-start gap-3">
            <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 p-2 flex flex-col items-center justify-center text-center text-[10px] text-white/80">
              <span className="font-bold text-[#00dfbf]">اینماد</span>
              <span>اعتماد الکترونیک</span>
            </div>
            <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 p-2 flex flex-col items-center justify-center text-center text-[10px] text-white/80">
              <span className="font-bold text-[#00dfbf]">ساماندهی</span>
              <span>وزارت صمت</span>
            </div>
            <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 p-2 flex flex-col items-center justify-center text-center text-[10px] text-white/80">
              <span className="font-bold text-[#00dfbf]">اتحادیه</span>
              <span>لوازم یدکی</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Responsive Animated Green Emerald Road for BMW F-Series */}
      <AnimatedBmwRoad />

      {/* Copyright Footer */}
      <div className="border-t border-white/10 bg-black/40 py-4 text-center text-[11px] text-[#71a69d]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>تمامی حقوق مادی و معنوی این وب‌سایت متعلق به بازرگانی نجفی می‌باشد.</span>
          <span className="font-mono text-white/60">BMW OEM Genuine & Tuning Parts Center</span>
        </div>
      </div>
    </footer>
  );
};
