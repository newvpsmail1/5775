import React from 'react';
import { ChevronLeft, Cpu, Shield, Wrench, Activity, Zap, Disc, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Category } from '../types';

interface CategoriesSliderProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export const CategoriesSlider: React.FC<CategoriesSliderProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  // Map icon names to Lucide icons
  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return Cpu;
      case 'Shield':
        return Shield;
      case 'Wrench':
        return Wrench;
      case 'Activity':
        return Activity;
      case 'Zap':
        return Zap;
      case 'Disc':
        return Disc;
      case 'Settings':
        return Settings;
      default:
        return Settings;
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 rounded-full bg-[#04635c] shadow-md shadow-[#04635c]/40" />
          <h2 className="text-lg sm:text-xl font-extrabold text-[#09322c]">
            دسته‌بندی قطعات BMW
          </h2>
          <span className="hidden sm:inline text-xs font-semibold text-[#295b53] mr-2">
            انتخاب سریع بر اساس سیستم فنی خودرو
          </span>
        </div>

        <button
          onClick={() => onSelectCategory('all')}
          className="text-xs sm:text-sm font-bold text-[#04635c] hover:text-[#057a71] flex items-center gap-1 transition-colors active:scale-95"
        >
          <span>مشاهده همه دسته‌ها</span>
          <ChevronLeft className="w-4 h-4 text-[#04635c]" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
        {categories.map((cat, idx) => {
          const Icon = getIcon(cat.iconName);
          const isSelected = selectedCategory === cat.id;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectCategory(cat.id)}
              className={`cursor-pointer rounded-2xl p-4 flex flex-col items-center justify-center text-center relative overflow-hidden transition-all duration-300 ${
                isSelected
                  ? 'glass-panel bg-white/80 border-2 border-[#04635c] shadow-[0_12px_28px_-6px_rgba(4,99,92,0.35)] scale-[1.03]'
                  : 'glass-card hover:bg-white/50 border border-white/60'
              }`}
            >
              {/* Animated active backdrop highlight */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    layoutId="activeCategoryHighlight"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="absolute inset-0 bg-gradient-to-b from-[#00dfbf]/15 to-[#04635c]/10 rounded-2xl pointer-events-none"
                  />
                )}
              </AnimatePresence>

              {/* Icon Container with smooth fade/scale transition */}
              <motion.div
                animate={{
                  backgroundColor: isSelected ? '#04635c' : 'rgba(255, 255, 255, 0.45)',
                  color: isSelected ? '#ffffff' : '#04635c',
                  scale: isSelected ? 1.08 : 1,
                  boxShadow: isSelected
                    ? '0 6px 16px rgba(4, 99, 92, 0.4)'
                    : '0 2px 8px rgba(4, 50, 44, 0.08)',
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 relative z-10 border border-white/60"
              >
                <Icon className="w-7 h-7" />
              </motion.div>

              {/* Category Name & Count with smooth color transitions */}
              <motion.h3
                animate={{
                  color: isSelected ? '#04635c' : '#0d342f',
                  fontWeight: isSelected ? 800 : 700,
                }}
                transition={{ duration: 0.2 }}
                className="text-xs sm:text-sm mb-1 relative z-10"
              >
                {cat.name}
              </motion.h3>

              <motion.span
                animate={{
                  color: isSelected ? '#034742' : '#2c5b53',
                  opacity: isSelected ? 1 : 0.85,
                }}
                transition={{ duration: 0.2 }}
                className="text-[10px] font-semibold relative z-10"
              >
                {cat.count.toLocaleString('fa-IR')} قطعه
              </motion.span>

              {/* Bottom Active Glow Accent Bar */}
              {isSelected && (
                <motion.div
                  layoutId="categoryActiveBar"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  exit={{ scaleX: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute bottom-0 left-4 right-4 h-1 bg-gradient-to-r from-[#04635c] via-[#00dfbf] to-[#04635c] rounded-t-full shadow-sm"
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
