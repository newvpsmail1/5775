import React from 'react';
import { Calendar, User, Clock, ChevronLeft, BookOpen } from 'lucide-react';
import { Article } from '../types';

interface ArticlesSectionProps {
  articles: Article[];
  onReadArticle: (article: Article) => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  articles,
  onReadArticle,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 rounded-full bg-[#04635c] shadow-md shadow-[#04635c]/40" />
          <h2 className="text-lg sm:text-xl font-extrabold text-[#09322c]">
            مجله تخصصی بازرگانی نجفی
          </h2>
          <span className="hidden sm:inline text-xs font-semibold text-[#295b53] mr-2">
            راهنمای نگهداری و مقالات تخصصی خودروهای BMW
          </span>
        </div>

        <button className="text-xs sm:text-sm font-bold text-[#04635c] hover:text-[#057a71] flex items-center gap-1 transition-colors">
          <span>مشاهده همه مقالات</span>
          <ChevronLeft className="w-4 h-4 text-[#04635c]" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((article) => (
          <article
            key={article.id}
            onClick={() => onReadArticle(article)}
            className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer border border-white/60 hover:shadow-xl transition-all"
          >
            {/* Article Image Container with Category Badge */}
            <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a2f2a]">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <span className="absolute top-3 right-3 glass-pill px-3 py-1 rounded-xl text-[11px] font-bold text-white shadow-md">
                {article.category}
              </span>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between text-right">
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[#0a2e29] group-hover:text-[#04635c] transition-colors leading-6 mb-2.5">
                  {article.title}
                </h3>
                <p className="text-xs text-[#2c5b52] leading-relaxed line-clamp-2 font-normal">
                  {article.summary}
                </p>
              </div>

              {/* Meta details footer */}
              <div className="pt-4 mt-4 border-t border-white/40 flex items-center justify-between text-[11px] text-[#33655c] font-medium">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#04635c]" />
                  <span>{article.author}</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#04635c]" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#04635c]" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
