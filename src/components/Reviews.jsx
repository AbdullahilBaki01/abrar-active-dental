import React, { useState } from 'react';
import {
  Star,
  ThumbsUp,
  ChevronDown,
  Quote,
  Video,
  ExternalLink,
  Facebook,
} from 'lucide-react';
import { reviewsData, reviewVideosData } from '../data/reviews';
import { clinicData } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

export default function Reviews() {
  const { t, isBn } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const displayedReviews = showAll ? reviewsData : reviewsData.slice(0, 3);

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#8DD0F5]/18 via-sky-50/40 to-slate-50/60 border-y border-[#8DD0F5]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#072444] bg-[#8DD0F5]/30 px-3.5 py-1 rounded-full border border-[#78C4EF]/60 shadow-sm inline-block mb-3">
            {t('reviews.subtitle')}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#072444] tracking-tight mb-3">
            {t('reviews.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('reviews.desc')}
          </p>
        </div>

        {/* 3 Boxes Grid (Expandable to All) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedReviews.map((review) => {
            const name = isBn ? review.nameBn : review.name;
            const location = isBn ? review.locationBn : review.location;
            const treatment = isBn ? review.treatmentBn : review.treatment;
            const comment = isBn ? review.commentBn : review.comment;

            return (
              <div
                key={review.id}
                className="group relative bg-white/95 rounded-3xl p-7 border border-[#8DD0F5]/45 shadow-[0_4px_20px_rgba(74,155,218,0.06)] hover:shadow-[0_16px_32px_rgba(74,155,218,0.18)] hover:border-[#4A9BDA] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Hero sky/light-sky/soft-aqua hover top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4A9BDA] via-[#78C4EF] to-[#8DD0F5] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top Rating & Treatment Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#8DD0F5]/25 text-[#072444] border border-[#78C4EF]/45">
                      {treatment}
                    </span>
                  </div>

                  {/* Quote Icon & Content */}
                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-[#8DD0F5]/40 absolute -top-3 -left-2 -z-0 opacity-60" />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic relative z-10 font-normal">
                      "{comment}"
                    </p>
                  </div>
                </div>

                {/* Patient Signature Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#072444] group-hover:text-[#4A9BDA] transition-colors">
                      {name}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {location} • {review.date}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <ThumbsUp className="w-3 h-3 text-emerald-600" />
                    <span>{isBn ? 'সন্তুষ্ট রোগী' : 'Verified'}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* See More / Show Less Button */}
        {reviewsData.length > 3 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-[#072444] bg-[#8DD0F5]/25 hover:bg-[#8DD0F5]/40 active:scale-95 border border-[#78C4EF]/60 rounded-full shadow-sm hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A9BDA] min-h-[44px]"
            >
              <span>
                {showAll
                  ? t('reviews.seeLess')
                  : `${t('reviews.seeMore')} (${reviewsData.length})`}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAll ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* FACEBOOK REELS & VIDEO HIGHLIGHTS SHOWCASE */}
        {/* ========================================================= */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[#8DD0F5]/40">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#072444] bg-[#8DD0F5]/30 px-3.5 py-1 rounded-full border border-[#78C4EF]/60 shadow-sm mb-3">
              <Video className="w-3.5 h-3.5 text-sky-700" />
              <span>{isBn ? 'ভিডিও রিভিউ ও রিলস' : 'Video Reels & Stories'}</span>
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#072444] tracking-tight mb-2.5">
              {t('reviews.videosTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t('reviews.videosDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {reviewVideosData.map((video) => {
              const title = isBn ? video.titleBn : video.titleEn;
              const tag = isBn ? video.tagBn : video.tagEn;
              const embedSrc = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
                video.url
              )}&show_text=false&t=0`;

              return (
                <div
                  key={video.id}
                  className="bg-white/95 rounded-3xl overflow-hidden border border-[#8DD0F5]/55 shadow-[0_8px_28px_rgba(74,155,218,0.1)] hover:shadow-[0_18px_38px_rgba(74,155,218,0.2)] transition-all duration-300 flex flex-col"
                >
                  {/* Top sky accent bar */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#072444] via-[#4A9BDA] to-[#8DD0F5]" />

                  {/* Reserved 9:16 Aspect Ratio Portrait Video Frame (prevents CLS) */}
                  <div className="relative w-full max-w-[340px] mx-auto pt-4 px-4">
                    <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-[#072444] border border-slate-200 shadow-inner">
                      <iframe
                        src={embedSrc}
                        title={title}
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    </div>
                  </div>

                  {/* Card Footer & Direct Facebook Fallback Link */}
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-2 mt-auto">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-800 bg-sky-100/80 px-2 py-0.5 rounded-full border border-sky-200 mb-1">
                        <Facebook className="w-3 h-3 text-sky-700" />
                        <span>{tag}</span>
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-[#072444] truncate">
                        {title}
                      </h4>
                    </div>

                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t('reviews.watchOnFb')}: ${title}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#072444] bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors shrink-0 min-h-[44px]"
                    >
                      <span>{t('reviews.watchOnFb')}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-sky-700" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Review us on Facebook CTA */}
          <div className="mt-10 text-center">
            <a
              href={clinicData.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#072444] hover:bg-[#0c3966] active:scale-95 shadow-lg shadow-sky-950/15 transition-all min-h-[44px]"
            >
              <Facebook className="w-4 h-4 text-cyan-200" />
              <span>{t('reviews.reviewOnFb')}</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-200" />
            </a>
            <p className="text-xs text-slate-500 mt-2.5">
              {t('reviews.fbCommunity')}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
