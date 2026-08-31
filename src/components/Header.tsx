import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  Sun,
  Moon,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Phone,
  HelpCircle,
  Package,
  Info,
  Percent,
  Car,
  Layers,
  Sparkles,
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { CATEGORIES, SPECIAL_OFFERS, POPULAR_PRODUCTS } from '../data/mockData';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cart,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Combined product dataset for auto-suggestions
  const allProducts = useMemo(() => [...SPECIAL_OFFERS, ...POPULAR_PRODUCTS], []);

  // Distinct BMW models from products
  const bmwModels = useMemo(() => {
    const modelSet = new Set<string>();
    allProducts.forEach((p) => {
      // Clean up car models into recognizable tags
      if (p.carModel) {
        modelSet.add(p.carModel);
      }
    });
    // Add common quick model aliases
    const commonChassis = ['BMW 528i F10', 'BMW 328i F30', 'BMW G30 (530i / 540i)', 'BMW M4 F82 / M3', 'BMW X5 G05 / X6 G06', 'موتورهای B48 / B58'];
    commonChassis.forEach((m) => modelSet.add(m));
    return Array.from(modelSet);
  }, [allProducts]);

  // Click outside listener to dismiss auto-suggest dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut (Escape to close)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsSearchFocused(false);
    }
  };

  // Filtered auto-suggest results
  const query = searchQuery.trim().toLowerCase();
  const matchingCategories = useMemo(() => {
    if (!query) return CATEGORIES.slice(0, 4);
    return CATEGORIES.filter((c) => c.name.toLowerCase().includes(query) || c.id.toLowerCase().includes(query));
  }, [query]);

  const matchingModels = useMemo(() => {
    if (!query) return bmwModels.slice(0, 4);
    return bmwModels.filter((m) => m.toLowerCase().includes(query)).slice(0, 4);
  }, [query, bmwModels]);

  const matchingProducts = useMemo(() => {
    if (!query) return [];
    return allProducts
      .filter((p) => p.title.toLowerCase().includes(query) || p.code.toLowerCase().includes(query) || p.carModel.toLowerCase().includes(query))
      .slice(0, 4);
  }, [query, allProducts]);

  const hasSuggestions = isSearchFocused && (matchingCategories.length > 0 || matchingModels.length > 0 || matchingProducts.length > 0 || !query);

  const handleSelectCategorySuggestion = (catId: string) => {
    onSelectCategory(catId);
    setIsSearchFocused(false);
  };

  const handleSelectModelSuggestion = (modelName: string) => {
    onSearchChange(modelName);
    setIsSearchFocused(false);
  };

  const handleSelectProductSuggestion = (productTitle: string) => {
    onSearchChange(productTitle);
    setIsSearchFocused(false);
  };

  const handleClearSearch = () => {
    onSearchChange('');
  };

  const navItems = [
    { id: 'all', label: 'صفحه اصلی' },
    { id: 'engine', label: 'لوازم موتوری' },
    { id: 'body', label: 'لوازم بدنه' },
    { id: 'maintenance', label: 'لوازم مصرفی' },
    { id: 'suspension', label: 'سیستم تعلیق' },
    { id: 'electronics', label: 'برق و روشنایی' },
    { id: 'discounts', label: 'تخفیف‌ها %', hasPercent: true },
  ];

  return (
    <header className="w-full relative z-30 pt-3 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
      {/* Top Utility Bar */}
      <div className="flex items-center justify-between text-xs text-[#17463f] font-medium pb-3 border-b border-white/20">
        {/* Right side in RTL (location) */}
        <div className="flex items-center gap-1.5 cursor-pointer hover:text-[#04635c] transition-colors">
          <MapPin className="w-3.5 h-3.5 text-[#04635c]" />
          <span>ارسال به سراسر ایران</span>
          <ChevronDown className="w-3 h-3 text-[#04635c]" />
        </div>

        {/* Left side in RTL (links) */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button className="flex items-center gap-1 hover:text-[#04635c] transition-colors">
            <HelpCircle className="w-3 h-3 text-[#04635c]" />
            <span>راهنما</span>
          </button>
          <span className="text-white/40">|</span>
          <button className="flex items-center gap-1 hover:text-[#04635c] transition-colors">
            <Package className="w-3 h-3 text-[#04635c]" />
            <span>پیگیری سفارش</span>
          </button>
          <span className="text-white/40">|</span>
          <button className="flex items-center gap-1 hover:text-[#04635c] transition-colors">
            <Info className="w-3 h-3 text-[#04635c]" />
            <span>درباره ما</span>
          </button>
          <span className="text-white/40">|</span>
          <button className="flex items-center gap-1 hover:text-[#04635c] transition-colors">
            <Phone className="w-3 h-3 text-[#04635c]" />
            <span>تماس با ما</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="mt-3.5 flex items-center justify-between gap-3 sm:gap-6">
        {/* Right Section: Logo & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 rounded-2xl glass-panel flex items-center justify-center text-[#0e3a34] hover:bg-white/40 transition-colors"
            aria-label="منو"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#04635c]" /> : <Menu className="w-5 h-5 text-[#04635c]" />}
          </button>

          {/* Logo Badge matching the uploaded image */}
          <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl cursor-pointer shadow-sm group">
            {/* BMW Roundel Emblem */}
            <div className="w-10 h-10 rounded-full border-2 border-white/80 overflow-hidden relative shadow-inner bg-gradient-to-tr from-[#00387b] via-[#005ea6] to-[#0094d8] flex items-center justify-center p-0.5">
              <div className="w-full h-full rounded-full border border-black/30 grid grid-cols-2 grid-rows-2 overflow-hidden bg-black/90">
                <div className="bg-[#0066b1]"></div>
                <div className="bg-white"></div>
                <div className="bg-white"></div>
                <div className="bg-[#0066b1]"></div>
              </div>
            </div>

            <div className="text-right">
              <div className="font-extrabold tracking-wider text-sm sm:text-base text-[#0a2f2a] flex items-center gap-1.5">
                <span>NAJAFI</span>
                <span className="text-[10px] font-black text-white bg-[#04635c] px-1.5 py-0.5 rounded italic">
                  ///M
                </span>
              </div>
              <div className="text-[10px] text-[#24524b] font-semibold tracking-wide">
                AUTO PARTS
              </div>
            </div>
          </div>
        </div>

        {/* Center Section: Search Bar Capsule with Auto-Suggest Dropdown */}
        <div ref={searchContainerRef} className="flex-1 max-w-xl mx-2 sm:mx-4 relative">
          <div className={`relative flex items-center w-full glass-panel rounded-full p-1.5 pr-4 transition-all duration-200 shadow-inner ${
            isSearchFocused ? 'ring-2 ring-[#04635c] bg-white/70 shadow-lg' : 'focus-within:ring-2 focus-within:ring-[#04635c]/40'
          }`}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onKeyDown={handleKeyDown}
              placeholder="جستجو در بین محصولات و قطعات BMW..."
              className="w-full bg-transparent border-none outline-none text-xs sm:text-sm text-[#0f342e] placeholder-[#386b62] pr-2 font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="w-6 h-6 rounded-full hover:bg-black/10 text-gray-500 flex items-center justify-center ml-1 transition-colors"
                title="پاک کردن جستجو"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#04635c] hover:bg-[#057a71] text-white flex items-center justify-center shrink-0 transition-all shadow-md active:scale-95"
              aria-label="جستجو"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          </div>

          {/* Auto-Suggest Dropdown */}
          <AnimatePresence>
            {hasSuggestions && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mt-2 bg-[#ffffff]/95 dark:bg-[#032b24]/95 backdrop-blur-2xl rounded-3xl p-4 shadow-[0_20px_50px_rgba(4,50,44,0.35)] border border-[#00dfbf]/50 z-50 overflow-hidden text-right"
              >
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                  {/* Category Suggestions */}
                  {matchingCategories.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#04635c] dark:text-[#00dfbf] mb-2 px-1">
                        <Layers className="w-3.5 h-3.5" />
                        <span>دسته‌بندی‌های مرتبط</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {matchingCategories.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => handleSelectCategorySuggestion(cat.id)}
                            className="flex items-center justify-between p-2 rounded-xl bg-white/60 dark:bg-white/5 hover:bg-[#04635c]/10 dark:hover:bg-[#00dfbf]/10 border border-black/5 dark:border-white/10 transition-all text-xs text-[#0f342e] dark:text-white font-medium group"
                          >
                            <span className="group-hover:text-[#04635c] dark:group-hover:text-[#00dfbf] transition-colors">{cat.name}</span>
                            <span className="text-[10px] text-gray-500 font-mono">({cat.count})</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* BMW Model Suggestions */}
                  {matchingModels.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#04635c] dark:text-[#00dfbf] mb-2 px-1">
                        <Car className="w-3.5 h-3.5" />
                        <span>مدل‌های خودرو BMW</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {matchingModels.map((model, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSelectModelSuggestion(model)}
                            className="px-2.5 py-1.5 rounded-xl bg-[#04635c]/10 hover:bg-[#04635c] hover:text-white dark:bg-[#00dfbf]/15 dark:hover:bg-[#00dfbf] dark:hover:text-[#03261f] text-[#04635c] dark:text-[#c4efe7] text-xs font-semibold border border-[#04635c]/20 transition-all flex items-center gap-1"
                          >
                            <Sparkles className="w-3 h-3 opacity-70" />
                            <span>{model}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching Products */}
                  {matchingProducts.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#04635c] dark:text-[#00dfbf] mb-2 px-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>قطعات و لوازم پیشنهادی</span>
                      </div>
                      <div className="space-y-1.5">
                        {matchingProducts.map((prod) => (
                          <button
                            key={prod.id}
                            onClick={() => handleSelectProductSuggestion(prod.title)}
                            className="w-full flex items-center justify-between p-2 rounded-xl bg-white/60 dark:bg-white/5 hover:bg-[#04635c]/10 dark:hover:bg-[#00dfbf]/10 border border-black/5 dark:border-white/10 transition-all text-right group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={prod.image}
                                alt={prod.title}
                                className="w-9 h-9 rounded-lg object-contain bg-white p-1 border border-black/10 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#0d342f] dark:text-white truncate group-hover:text-[#04635c] dark:group-hover:text-[#00dfbf] transition-colors">
                                  {prod.title}
                                </p>
                                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                                  {prod.carModel}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0 text-xs font-black text-[#04635c] dark:text-[#00dfbf] mr-2">
                              <span>{prod.price.toLocaleString('fa-IR')}</span>
                              <span className="text-[9px] font-normal text-gray-500">تومان</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#04635c] dark:group-hover:text-[#00dfbf] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Empty state hint */}
                  {!query && (
                    <div className="text-center py-1 text-[11px] text-gray-500 dark:text-gray-400 border-t border-black/5 dark:border-white/10 pt-2 flex items-center justify-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#00dfbf]" />
                      <span>با تایپ نام قطعه، کد فنی یا مدل BMW، پیشنهادات بلادرنگ نمایش داده می‌شود.</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Left Section: Theme Toggle, User, Cart Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Day / Night switch button */}
          <button
            onClick={onToggleDarkMode}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl glass-panel flex items-center justify-center text-[#04635c] hover:bg-white/40 transition-colors shadow-sm"
            title="تغییر تم"
            aria-label="تغییر تم"
          >
            {isDarkMode ? <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" /> : <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-[#04635c]" />}
          </button>

          {/* User Account Button */}
          <button className="hidden sm:flex items-center gap-2 glass-panel px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-[#0d342f] hover:bg-white/40 transition-colors shadow-sm">
            <User className="w-4 h-4 text-[#04635c]" />
            <span>ورود / ثبت نام</span>
          </button>

          {/* Shopping Cart Button with counter badge */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 glass-panel px-3 sm:px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-[#0d342f] hover:bg-white/50 transition-all shadow-sm active:scale-95"
          >
            <div className="relative">
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-[#04635c]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#04635c] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow">
                  {totalCartCount}
                </span>
              )}
            </div>
            <span className="hidden md:inline">سبد خرید</span>
          </button>
        </div>
      </div>

      {/* Category Navigation Pill Bar */}
      <nav className="mt-3.5 glass-panel rounded-2xl px-3 py-2 hidden lg:flex items-center justify-between text-xs sm:text-sm font-semibold text-[#143d37] shadow-sm">
        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isActive = selectedCategory === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectCategory(item.id)}
                className={`relative px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-white/50 text-[#04635c] shadow-sm font-bold'
                    : 'text-[#1e4a43] hover:bg-white/20 hover:text-[#04635c]'
                }`}
              >
                <span>{item.label}</span>
                {item.hasPercent && (
                  <Percent className="w-3.5 h-3.5 text-[#04635c]" />
                )}
                {isActive && (
                  <span className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-[#04635c] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#04635c] font-bold px-3">
          <span className="w-2 h-2 rounded-full bg-[#04635c] animate-ping" />
          <span>تضمین اصالت ۱۰۰٪ قطعات ب ام و</span>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 glass-panel rounded-2xl p-4 flex flex-col gap-2 text-sm text-[#113a34]">
          <div className="flex items-center justify-between pb-3 border-b border-white/20">
            <span className="font-bold">دسته‌بندی‌ها و منوی سایت</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#04635c] p-1"
            >
              <X className="w-4 h-4 text-[#04635c]" />
            </button>
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectCategory(item.id);
                setMobileMenuOpen(false);
              }}
              className={`text-right py-2.5 px-3 rounded-xl transition-colors ${
                selectedCategory === item.id
                  ? 'bg-white/40 text-[#04635c] font-bold'
                  : 'hover:bg-white/20'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-white/20 flex flex-col gap-2">
            <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/40 font-semibold">
              <User className="w-4 h-4 text-[#04635c]" />
              <span>ورود / ثبت نام کاربری</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
