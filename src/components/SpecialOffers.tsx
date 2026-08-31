import React, { useMemo } from 'react';
import { Heart, ShoppingCart, ChevronLeft, Star, Sparkles, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface SpecialOffersProps {
  products: Product[];
  allProducts?: Product[];
  searchQuery?: string;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onViewAllClick: () => void;
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({
  products,
  allProducts = [],
  searchQuery = '',
  onAddToCart,
  onQuickView,
  onViewAllClick,
  favorites,
  onToggleFavorite,
}) => {
  // Format price in Persian format with commas
  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR');
  };

  const isSearching = searchQuery.trim().length > 0;

  // Search-based suggestion logic: suggests similar products based on user's search keywords
  const searchSuggestions = useMemo(() => {
    if (!isSearching || allProducts.length === 0) return [];
    
    const query = searchQuery.toLowerCase().trim();
    const queryTokens = query.split(/\s+/).filter(Boolean);
    const directIds = new Set(products.map((p) => p.id));

    // Matched categories and models from direct results
    const matchedCategories = new Set<string>(products.map((p) => p.category));
    const matchedModels = new Set<string>(products.map((p) => p.carModel.toLowerCase()));

    // Candidates not already in direct results
    const candidates = allProducts.filter((p) => !directIds.has(p.id));

    const scored = candidates.map((product) => {
      let score = 0;
      const titleLower = product.title.toLowerCase();
      const carModelLower = product.carModel.toLowerCase();
      const categoryLower = product.category.toLowerCase();
      const codeLower = product.code.toLowerCase();

      // Keyword token matching
      for (const token of queryTokens) {
        if (titleLower.includes(token)) score += 6;
        if (carModelLower.includes(token)) score += 5;
        if (categoryLower.includes(token)) score += 4;
        if (codeLower.includes(token)) score += 4;
      }

      // Category matching
      if (matchedCategories.has(product.category)) {
        score += 4;
      }

      // Car model matching
      for (const model of matchedModels) {
        if (carModelLower.includes(model) || model.includes(carModelLower)) {
          score += 3;
        }
      }

      // General quality bonus
      if (product.isSpecial) score += 1;
      if (product.rating >= 4.8) score += 1;

      return { product, score };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    const relevant = scored.filter((item) => item.score > 0).map((item) => item.product);
    if (relevant.length > 0) {
      return relevant.slice(0, 6);
    }

    // Fallback if no specific score matched: provide top popular items
    return candidates.slice(0, 6);
  }, [isSearching, searchQuery, allProducts, products]);

  // Reusable Product Card Component with Staggered Fade-in Animation
  const renderProductCard = (product: Product, index: number, isSuggested = false) => {
    const isFav = favorites.includes(product.id);

    return (
      <motion.div
        key={`${isSuggested ? 'suggest-' : 'prod-'}${product.id}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{
          duration: 0.45,
          delay: (index % 6) * 0.08,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="rounded-2xl p-3 sm:p-3.5 flex flex-col justify-between group relative overflow-hidden bg-[#47896e] text-white border border-white/60 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00dfbf]/80 hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3),0_0_20px_rgba(0,223,191,0.35)]"
      >
        {/* Top Row: Discount Tag & Favorite Button */}
        <div className="flex items-center justify-between mb-2 z-10">
          {product.discountPercent ? (
            <span className="text-[10px] sm:text-xs font-bold bg-[#04635c] text-white px-2 py-0.5 rounded-lg shadow-sm border border-white/20">
              %{product.discountPercent.toLocaleString('fa-IR')}
            </span>
          ) : (
            <span />
          )}

          <button
            onClick={() => onToggleFavorite(product.id)}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              isFav
                ? 'bg-[#fa4248] text-white shadow-sm'
                : 'bg-white/30 text-white hover:bg-white hover:text-[#04635c]'
            }`}
            aria-label="نشان کردن"
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Product Thumbnail - Pure White Background */}
        <div
          onClick={() => onQuickView(product)}
          className="relative w-full aspect-square rounded-xl bg-white border border-white/80 p-2 sm:p-3 flex items-center justify-center cursor-pointer group/img overflow-hidden mb-3 shadow-sm transition-transform duration-300"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain transform group-hover/img:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Product Title */}
        <div className="text-right mb-3">
          <h3
            onClick={() => onQuickView(product)}
            title={product.title}
            className="text-xs sm:text-sm font-bold text-white line-clamp-2 h-10 leading-5 cursor-pointer hover:text-[#c4f2e8] transition-colors"
          >
            {product.title}
          </h3>
          <div className="flex items-center gap-1 text-[11px] text-[#d6f5ed] mt-1 font-medium">
            <Star className="w-3 h-3 text-[#f0bb40] fill-current" />
            <span>{product.rating.toLocaleString('fa-IR')}</span>
            <span className="text-white/80">({product.carModel.slice(0, 14)})</span>
          </div>
        </div>

        {/* Price & Action Button Footer */}
        <div className="pt-2 border-t border-white/30 flex items-center justify-between gap-1">
          {/* Add to cart Button (Left in RTL) */}
          <button
            onClick={() => onAddToCart(product)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#04635c] hover:bg-[#057a71] active:scale-90 text-white flex items-center justify-center shadow-md transition-all shrink-0 border border-white/30"
            title="افزودن به سبد خرید"
            aria-label="افزودن به سبد"
          >
            <ShoppingCart className="w-4 h-4 text-white" />
          </button>

          {/* Price with smooth transition (Right in RTL) */}
          <div className="text-left flex flex-col items-end transition-all duration-300">
            {product.originalPrice && (
              <span className="text-[10px] text-white/70 line-through font-medium transition-all duration-300">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <div className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-0.5 transition-all duration-300">
              <span className="inline-block transition-transform duration-200">{formatPrice(product.price)}</span>
              <span className="text-[10px] font-normal text-white/85">تومان</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-8">
      {/* Header with teal marker & View All button */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 rounded-full bg-[#04635c] shadow-md shadow-[#04635c]/40" />
          <h2 className="text-lg sm:text-xl font-extrabold text-[#09322c]">
            {isSearching ? `نتایج جستجو برای «${searchQuery}»` : 'پیشنهاد ویژه'}
          </h2>
          <span className="hidden sm:inline text-xs font-semibold text-[#295b53] mr-2">
            {isSearching
              ? `${products.length.toLocaleString('fa-IR')} مورد یافت شد`
              : 'تخفیف‌های استثنایی قطعات اصل BMW'}
          </span>
        </div>

        <button
          onClick={onViewAllClick}
          className="btn-teal px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md active:scale-95 transition-all"
        >
          {/* Luminous Animated Beacon */}
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00dfbf] opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00dfbf] shadow-[0_0_8px_#00dfbf] cta-beacon" />
          </span>
          <span>مشاهده همه</span>
          <ChevronLeft className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Carousel / Product Grid Container */}
      <div className="relative rounded-3xl p-4 sm:p-5 bg-white/40 dark:bg-[#062c26]/50 backdrop-blur-xl border border-[#00dfbf]/30 shadow-[0_10px_35px_-10px_rgba(4,99,92,0.15),0_0_20px_rgba(0,223,191,0.15)] transition-all overflow-hidden group/container">
        {/* Subtle Ambient Particle Light Flakes in Carousel Background */}
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#00dfbf]/10 rounded-full blur-2xl pointer-events-none group-hover/container:scale-125 transition-transform duration-700" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#04635c]/15 rounded-full blur-2xl pointer-events-none group-hover/container:scale-125 transition-transform duration-700" />

        {/* Shimmer Floating Sparkle Specks */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <span className="absolute top-3 left-1/4 w-1.5 h-1.5 rounded-full bg-[#00dfbf] animate-ping" style={{ animationDuration: '3s' }} />
          <span className="absolute bottom-4 right-1/3 w-1 h-1 rounded-full bg-[#04635c] animate-pulse" style={{ animationDuration: '2s' }} />
          <span className="absolute top-1/2 right-12 w-2 h-2 rounded-full bg-[#00dfbf]/60 blur-[1px] animate-bounce" style={{ animationDuration: '4s' }} />
        </div>

        {/* Main Grid with Staggered Fade-in */}
        {products.length === 0 ? (
          <div className="text-center py-8 text-[#09322c] relative z-10">
            <Search className="w-10 h-10 mx-auto text-[#04635c]/60 mb-2" />
            <p className="text-sm font-bold">موردی با این عبارت یافت نشد.</p>
            <p className="text-xs text-[#295b53] mt-1">
              می‌توانید از پیشنهادات زیر بر اساس کلمات کلیدی استفاده نمایید.
            </p>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {products.slice(0, 6).map((product, idx) => renderProductCard(product, idx, false))}
          </div>
        )}

        {/* Suggestion Section Based on Search Keywords («پیشنهاد بر اساس جستجو») */}
        {isSearching && searchSuggestions.length > 0 && (
          <div className="mt-8 pt-6 border-t border-white/40 relative z-10">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#04635c] text-white flex items-center justify-center shadow-md border border-white/30">
                  <Sparkles className="w-4 h-4 text-[#00dfbf]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#09322c]">
                    پیشنهاد بر اساس جستجو
                  </h3>
                  <p className="text-[11px] text-[#24544c] font-medium">
                    محصولات و قطعات مشابه پیشنهادی بر اساس کلمات کلیدی «{searchQuery}»
                  </p>
                </div>
              </div>

              <span className="text-[11px] font-bold bg-[#04635c]/15 text-[#04635c] px-3 py-1 rounded-full border border-[#04635c]/25">
                {searchSuggestions.length.toLocaleString('fa-IR')} قطعه مشابه
              </span>
            </div>

            {/* Suggestions Grid with Staggered Fade-in */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
              {searchSuggestions.map((product, idx) => renderProductCard(product, idx, true))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

