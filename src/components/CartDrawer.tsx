import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ShieldCheck, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [itemToDelete, setItemToDelete] = useState<CartItem | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR');
  };

  const handleMinusClick = (item: CartItem) => {
    if (item.quantity === 1) {
      setItemToDelete(item);
    } else {
      onUpdateQuantity(item.product.id, -1);
    }
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      onRemoveItem(itemToDelete.product.id);
      setItemToDelete(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => {
          setItemToDelete(null);
          onClose();
        }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-out Drawer */}
      <div className="relative z-50 w-full max-w-md bg-[#eef6f3] shadow-2xl border-r border-white/60 flex flex-col h-full text-right">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-black/10 glass-panel flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#006e63]" />
            <h3 className="font-extrabold text-base text-[#0a2e29]">
              سبد خرید شما ({totalCount.toLocaleString('fa-IR')})
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-[#0a2e29] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 relative">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-[#006e63]/10 flex items-center justify-center text-[#006e63]">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h4 className="font-bold text-base text-[#0a2e29]">سبد خرید شما خالی است</h4>
              <p className="text-xs text-[#2e5d55]">
                برای مشاهده قطعات و لوازم BMW می‌توانید به دسته‌بندی‌ها یا پیشنهادات ویژه سر بزنید.
              </p>
              <button
                onClick={onClose}
                className="btn-teal px-6 py-2.5 rounded-xl text-xs font-bold"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="glass-card rounded-2xl p-3.5 flex items-center justify-between gap-3 border border-white/80 bg-white/70"
              >
                {/* Product Image */}
                <div className="w-16 h-16 rounded-xl bg-white p-2 shrink-0 border border-gray-100 flex items-center justify-center">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 text-right">
                  <h4 className="font-bold text-xs text-[#0a2e29] line-clamp-1">
                    {item.product.title}
                  </h4>
                  <div className="text-[10px] text-[#2c5f56] font-medium mt-0.5">
                    کد فنی: {item.product.code}
                  </div>
                  <div className="text-xs font-black text-[#04635c] mt-1">
                    {formatPrice(item.product.price * item.quantity)} تومان
                  </div>
                </div>

                {/* Quantity Controls & Remove */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => setItemToDelete(item)}
                    className="text-red-500 hover:text-red-700 p-1 transition-colors"
                    title="حذف از سبد"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5 bg-white/80 rounded-xl p-1 border border-black/10">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 1)}
                      className="w-5 h-5 rounded-lg bg-[#04635c] hover:bg-[#057a71] text-white flex items-center justify-center active:scale-90"
                    >
                      <Plus className="w-3 h-3 text-white" />
                    </button>
                    <span className="text-xs font-bold px-1.5">
                      {item.quantity.toLocaleString('fa-IR')}
                    </span>
                    <button
                      onClick={() => handleMinusClick(item)}
                      className="w-5 h-5 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 flex items-center justify-center active:scale-90"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Confirmation Toast Dialog for Deleting Items */}
          <AnimatePresence>
            {itemToDelete && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.2 }}
                  className="w-full max-w-sm rounded-2xl bg-[#04332c] text-white p-4.5 border border-[#00dfbf]/50 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-right">
                      <h4 className="font-bold text-sm text-white">تأیید حذف کالا</h4>
                      <p className="text-xs text-white/80 mt-1 leading-5">
                        آیا از حذف «<span className="text-[#00dfbf] font-bold">{itemToDelete.product.title}</span>» از سبد خرید مطمئن هستید؟
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2.5 mt-4 pt-3 border-t border-white/20">
                    <button
                      onClick={() => setItemToDelete(null)}
                      className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
                    >
                      انصراف
                    </button>
                    <button
                      onClick={confirmDelete}
                      className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>بله، حذف کن</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-5 glass-panel border-t border-black/10 space-y-4">
            <div className="space-y-2 text-xs text-[#1d4c44]">
              <div className="flex justify-between items-center">
                <span>جمع کل قطعات:</span>
                <span className="font-bold text-[#0a2e29]">{formatPrice(subtotal)} تومان</span>
              </div>
              <div className="flex justify-between items-center">
                <span>هزینه بسته‌بندی و بیمه:</span>
                <span className="font-bold text-[#04635c]">رایگان</span>
              </div>
              <div className="pt-2 border-t border-black/10 flex justify-between items-center text-sm font-black text-[#072521]">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-base text-[#04635c]">{formatPrice(subtotal)} تومان</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#005e54] bg-white/60 p-2.5 rounded-xl border border-white/80 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#04635c] shrink-0" />
              <span>ارسال سریع و مطمئن با بارکد رهگیری پستی به سراسر کشور</span>
            </div>

            <button
              onClick={() => {
                alert('سفارش شما با موفقیت ثبت شد و به زودی با شما تماس گرفته می‌شود.');
                onClearCart();
                onClose();
              }}
              className="btn-teal w-full py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition-all"
            >
              {/* Luminous Animated Beacon Orb */}
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00dfbf] opacity-80" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00dfbf] shadow-[0_0_8px_#00dfbf] cta-beacon" />
              </span>
              <span>تکمیل خرید و پرداخت</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
