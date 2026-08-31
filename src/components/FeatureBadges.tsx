import React from 'react';
import { ShieldCheck, Truck, Headphones, Award } from 'lucide-react';

export const FeatureBadges: React.FC = () => {
  const features = [
    {
      title: 'ضمانت اصالت',
      subtitle: 'کالاهای اورجینال BMW',
      icon: ShieldCheck,
    },
    {
      title: 'ارسال سریع',
      subtitle: 'به سراسر ایران',
      icon: Truck,
    },
    {
      title: 'پشتیبانی حرفه‌ای',
      subtitle: '۷ روز هفته - ۲۴ ساعته',
      icon: Headphones,
    },
    {
      title: 'بهترین قیمت',
      subtitle: 'مناسب‌ترین در بازار',
      icon: Award,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {features.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 group hover:shadow-lg transition-all"
            >
              {/* Icon in teal container */}
              <div className="w-12 h-12 rounded-xl bg-white/40 border border-white/60 flex items-center justify-center text-[#04635c] shrink-0 group-hover:scale-110 group-hover:bg-[#04635c] group-hover:text-white transition-all shadow-inner">
                <Icon className="w-6 h-6" />
              </div>

              {/* Text */}
              <div className="text-right">
                <h3 className="font-bold text-xs sm:text-sm text-[#0d342f] group-hover:text-[#04635c] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#2a5a52] font-medium mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
