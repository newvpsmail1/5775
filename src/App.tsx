import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { FeatureBadges } from './components/FeatureBadges';
import { SpecialOffers } from './components/SpecialOffers';
import { CategoriesSlider } from './components/CategoriesSlider';
import { DiscountedShowcase } from './components/DiscountedShowcase';
import { ArticlesSection } from './components/ArticlesSection';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { Footer } from './components/Footer';
import { CATEGORIES, SPECIAL_OFFERS, POPULAR_PRODUCTS, ARTICLES } from './data/mockData';
import { Product, CartItem, Article } from './types';
import { MessageCircle, Check, Heart, ArrowUp } from 'lucide-react';

export default function App() {
  // State
  const [cart, setCart] = useState<CartItem[]>([
    { product: SPECIAL_OFFERS[0], quantity: 1 },
    { product: SPECIAL_OFFERS[1], quantity: 1 },
  ]);
  const [favorites, setFavorites] = useState<string[]>(['bmw-part-1']);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Combined product list
  const allProducts = useMemo(() => {
    return [...SPECIAL_OFFERS, ...POPULAR_PRODUCTS];
  }, []);

  // Filtered products based on search & category
  const filteredProducts = useMemo(() => {
    return allProducts.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        (selectedCategory === 'discounts' ? !!item.discountPercent : item.category === selectedCategory);
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.carModel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allProducts, selectedCategory, searchQuery]);

  // Toast trigger helper
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`«${product.title}» به سبد خرید اضافه شد.`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('کالا از سبد خرید حذف شد.');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Favorite toggle
  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('از لیست علاقه‌مندی‌ها حذف شد.');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('به لیست علاقه‌مندی‌ها افزوده شد.');
        return [...prev, productId];
      }
    });
  };

  // Scroll to products
  const handleExploreClick = () => {
    const el = document.getElementById('special-offers-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 relative ${isDarkMode ? 'dark bg-[#0a231f]' : 'bg-[#699483]'}`}>
      {/* Background Emerald Ambient Fluid & Particles (Active in Day Theme) */}
      <BackgroundAnimation isDarkMode={isDarkMode} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 glass-card bg-[#04635c] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs sm:text-sm font-bold border border-white/40 animate-bounce">
          <Check className="w-4 h-4 text-[#00dfbf]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Main Body Content */}
      <main className="flex-1 space-y-2 relative z-10">
        {/* Hero Slider */}
        <HeroSlider onExploreClick={handleExploreClick} />

        {/* 4 Trust & Feature Badges */}
        <FeatureBadges />

        {/* Special Offers Section */}
        <div id="special-offers-section">
          <SpecialOffers
            products={searchQuery.trim() ? filteredProducts : (filteredProducts.length > 0 ? filteredProducts : SPECIAL_OFFERS)}
            allProducts={allProducts}
            searchQuery={searchQuery}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setQuickViewProduct(p)}
            onViewAllClick={() => setSelectedCategory('all')}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>

        {/* Categories Interactive Tiles */}
        <CategoriesSlider
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Discounted Festival Showcase with Timer */}
        <DiscountedShowcase
          products={POPULAR_PRODUCTS}
          onAddToCart={handleAddToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* Articles & Maintenance Guides */}
        <ArticlesSection
          articles={ARTICLES}
          onReadArticle={(art) => alert(`مطالعه مقاله: ${art.title}`)}
        />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Product Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isFavorite={quickViewProduct ? favorites.includes(quickViewProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Floating Support Button (Fixed Bottom-Right with scroll persistence) */}
      <button
        onClick={() => alert('تماس با پشتیبانی فنی بازرگانی نجفی: ۰۲۱-۸۸۹۹۰۰۱۱')}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#04635c] hover:bg-[#057a71] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center border border-white/40 group relative"
        title="پشتیبانی آنلاین"
        aria-label="پشتیبانی آنلاین"
      >
        <span className="absolute top-1 right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00dfbf] opacity-80" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00dfbf] shadow-[0_0_8px_#00dfbf]" />
        </span>
        <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform text-white" />
      </button>

      {/* Footer */}
      <Footer />
    </div>
  );
}
