import React, { useState, useMemo, useEffect } from 'react';
import {
  Calculator,
  Plus,
  Minus,
  Check,
  RotateCcw,
  Sparkles,
  PhoneCall,
  Calendar,
  Info,
  Clock,
  Search,
  CheckCircle2,
  Trash2,
  ArrowRight,
  X,
  ChevronUp,
} from 'lucide-react';
import {
  pricingCategories,
  pricingPresets,
  pricingTreatments,
  formatBDT,
  toBengaliNumber,
} from '../data/pricing';
import { clinicData } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import { generateWhatsAppEstimateUrl } from '../utils/whatsapp';

export default function PricingCalculator({ onBookWithEstimate }) {
  const { t, isBn, language } = useLanguage();

  // Active category filter tab
  const [activeCategory, setActiveCategory] = useState('all');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Selected treatments state: { [treatmentId]: { qty: number } }
  // Default to consultation & scaling for immediate preview
  const [selectedMap, setSelectedMap] = useState({
    consultation: { qty: 1 },
    scaling: { qty: 1 },
  });

  // Mobile Bottom Sheet modal state
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  // Prevent background scroll when mobile sheet modal is open
  useEffect(() => {
    if (mobileSheetOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileSheetOpen]);

  // Toggle selection
  const handleToggle = (treatmentId) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      if (next[treatmentId]) {
        delete next[treatmentId];
      } else {
        const item = pricingTreatments.find((t) => t.id === treatmentId);
        next[treatmentId] = { qty: item?.defaultQty || 1 };
      }
      return next;
    });
  };

  // Update quantity for quantity-allowed items
  const handleUpdateQty = (treatmentId, delta, e) => {
    if (e) e.stopPropagation();
    setSelectedMap((prev) => {
      const current = prev[treatmentId];
      if (!current) return prev;
      const item = pricingTreatments.find((t) => t.id === treatmentId);
      const min = item?.minQty || 1;
      const max = item?.maxQty || 10;
      const newQty = Math.max(min, Math.min(max, current.qty + delta));
      return {
        ...prev,
        [treatmentId]: { qty: newQty },
      };
    });
  };

  // Apply a preset combo
  const handleApplyPreset = (preset) => {
    const next = {};
    preset.treatmentIds.forEach((id) => {
      const item = pricingTreatments.find((t) => t.id === id);
      next[id] = { qty: item?.defaultQty || 1 };
    });
    setSelectedMap(next);
  };

  // Clear all
  const handleClearAll = () => {
    setSelectedMap({});
  };

  // Filtered treatments by category & search
  const filteredTreatments = useMemo(() => {
    return pricingTreatments.filter((item) => {
      const matchCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const nameEn = item.nameEn.toLowerCase();
      const nameBn = item.nameBn.toLowerCase();
      const descEn = item.descEn.toLowerCase();
      const descBn = item.descBn.toLowerCase();
      return (
        nameEn.includes(q) ||
        nameBn.includes(q) ||
        descEn.includes(q) ||
        descBn.includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  // Selected treatment items array with calculated costs
  const selectedItems = useMemo(() => {
    return Object.entries(selectedMap)
      .map(([id, meta]) => {
        const item = pricingTreatments.find((t) => t.id === id);
        if (!item) return null;
        const qty = meta.qty || 1;
        const itemMin = item.minPrice * qty;
        const itemMax = item.maxPrice * qty;
        return {
          ...item,
          qty,
          itemMin,
          itemMax,
        };
      })
      .filter(Boolean);
  }, [selectedMap]);

  // Total min and max cost calculation
  const totalMin = useMemo(() => {
    return selectedItems.reduce((acc, curr) => acc + curr.itemMin, 0);
  }, [selectedItems]);

  const totalMax = useMemo(() => {
    return selectedItems.reduce((acc, curr) => acc + curr.itemMax, 0);
  }, [selectedItems]);

  // Handle WhatsApp estimate click
  const handleSendWhatsApp = () => {
    const url = generateWhatsAppEstimateUrl({
      selectedTreatments: selectedItems,
      totalMin,
      totalMax,
      language,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Handle Book with estimate click
  const handleBookWithEstimate = () => {
    if (selectedItems.length === 0) return;

    setMobileSheetOpen(false);

    // Pick the primary service ID from the first selected item
    const primaryServiceId = selectedItems[0]?.serviceId || 'scaling-cleaning';

    // Build human readable notes summary
    const summaryText = isBn
      ? `ক্যালকুলেটর এস্টিমেট: ${selectedItems
          .map((i) => `${i.nameBn}${i.qty > 1 ? ` (${toBengaliNumber(i.qty)}টি)` : ''}`)
          .join(', ')} | সম্ভাব্য মোট খরচ: ${formatBDT(totalMin, true)} – ${formatBDT(totalMax, true)}`
      : `Calculator Estimate: ${selectedItems
          .map((i) => `${i.nameEn}${i.qty > 1 ? ` (${i.qty} units)` : ''}`)
          .join(', ')} | Estimated Range: ${formatBDT(totalMin, false)} – ${formatBDT(totalMax, false)}`;

    if (onBookWithEstimate) {
      onBookWithEstimate({
        serviceId: primaryServiceId,
        notes: summaryText,
      });
    }

    const appointmentEl = document.getElementById('appointment');
    if (appointmentEl) {
      appointmentEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="calculator"
      className="py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-sky-50/50 to-white relative overflow-hidden"
    >
      {/* Decorative background glow rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-sky-200/35 via-cyan-100/25 to-blue-200/35 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* SECTION HEADER - Mobile First Spacing */}
        {/* ========================================================= */}
        <div className="max-w-3xl mx-auto text-center mb-7 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-200/90 text-[#072444] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2.5 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>{t('calculator.badge')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#072444] tracking-tight mb-2 sm:mb-3 px-2">
            {t('calculator.title')}
          </h2>
          <p className="text-xs sm:text-base text-slate-600 leading-relaxed px-2 max-w-xl mx-auto">
            {t('calculator.subtitle')}
          </p>
        </div>

        {/* ========================================================= */}
        {/* QUICK PRESET COMBOS - Mobile Touch Friendly */}
        {/* ========================================================= */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
            <span className="text-xs sm:text-sm font-bold text-[#072444] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{t('calculator.presetLabel')}</span>
            </span>
            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg hover:bg-rose-50 active:scale-95 transition-all"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t('calculator.clearAll')}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {pricingPresets.map((preset) => {
              const isApplied = preset.treatmentIds.every(
                (id) => selectedMap[id]
              );
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between group active:scale-[0.99] min-h-[52px] ${
                    isApplied
                      ? 'bg-gradient-to-br from-sky-500/10 via-cyan-50/70 to-white border-sky-400 shadow-md shadow-sky-100 ring-2 ring-sky-400/40'
                      : 'bg-white hover:bg-sky-50/40 border-slate-200/90 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-1.5">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-sky-800 bg-sky-100/90 px-2.5 py-0.5 rounded-full border border-sky-200">
                        {isBn ? preset.badgeBn : preset.badgeEn}
                      </span>
                      {isApplied && (
                        <span className="flex items-center text-[11px] font-bold text-sky-700 gap-1 bg-sky-100/80 px-2 py-0.5 rounded-full">
                          <Check className="w-3 h-3 text-sky-600 stroke-[3]" />
                          <span>{isBn ? 'নির্বাচিত' : 'Active'}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#072444] group-hover:text-sky-800 transition-colors">
                      {isBn ? preset.nameBn : preset.nameEn}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {isBn ? preset.descBn : preset.descEn}
                    </p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-sky-700">
                    <span>{isBn ? 'প্যাকেজটি প্রয়োগ করুন' : 'Apply Combo'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* MAIN TWO-COLUMN CALCULATOR INTERFACE */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN: CATEGORIES & TREATMENT SELECTION (7 cols) */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            
            {/* Filter Pills & Search Container */}
            <div className="bg-white/90 backdrop-blur-md p-2.5 sm:p-3.5 rounded-2xl border border-sky-100 shadow-sm space-y-2.5">
              
              {/* Category Nav Tabs - Horizontal Smooth Scroll on Mobile */}
              <div
                role="tablist"
                aria-label={isBn ? 'চিকিৎসার ধরন নির্বাচন' : 'Treatment category selection'}
                className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                {pricingCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all min-h-[44px] flex items-center justify-center shrink-0 active:scale-95 ${
                        isActive
                          ? 'bg-[#072444] text-white shadow-sm shadow-[#072444]/20'
                          : 'bg-slate-100/90 text-slate-600 hover:bg-sky-100/70 hover:text-sky-900 active:bg-slate-200'
                      }`}
                    >
                      {isBn ? cat.labelBn : cat.labelEn}
                    </button>
                  );
                })}
              </div>

              {/* Search Box with Clear Button */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('calculator.searchPlaceholder')}
                  aria-label={t('calculator.searchPlaceholder')}
                  className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all min-h-[44px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* List of Treatments - Mobile Thumb Friendly Cards */}
            <div className="space-y-2.5 sm:space-y-3">
              {filteredTreatments.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-200 text-center text-slate-500">
                  <p className="text-xs sm:text-sm font-medium">
                    {isBn
                      ? 'কোনো চিকিৎসার ফলাফল পাওয়া যায়নি। অন্য কিছু লিখে খুঁজুন।'
                      : 'No treatments found matching your filter.'}
                  </p>
                </div>
              ) : (
                filteredTreatments.map((item) => {
                  const isSelected = Boolean(selectedMap[item.id]);
                  const currentQty = selectedMap[item.id]?.qty || 1;
                  const itemMinTotal = item.minPrice * currentQty;
                  const itemMaxTotal = item.maxPrice * currentQty;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggle(item.id)}
                      role="checkbox"
                      aria-checked={isSelected}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          handleToggle(item.id);
                        }
                      }}
                      className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none active:scale-[0.99] min-h-[64px] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                        isSelected
                          ? 'bg-gradient-to-r from-sky-50/95 via-cyan-50/50 to-white border-sky-400 shadow-md shadow-sky-100 ring-1 ring-sky-300'
                          : 'bg-white hover:bg-slate-50/70 border-slate-200/90 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start gap-3 sm:gap-3.5">
                        
                        {/* Custom Touch Accessible Checkbox indicator */}
                        <div className="pt-0.5 shrink-0">
                          <div
                            className="flex items-center justify-center w-7 h-7 rounded-xl border transition-all duration-200 shadow-sm"
                            style={{
                              borderColor: isSelected ? '#0284c7' : '#cbd5e1',
                              backgroundColor: isSelected ? '#0284c7' : '#f8fafc',
                            }}
                          >
                            {isSelected && (
                              <Check className="w-4 h-4 text-white stroke-[3]" />
                            )}
                          </div>
                        </div>

                        {/* Treatment Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            {item.popular && (
                              <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200">
                                {isBn ? 'জনপ্রিয়' : 'Popular'}
                              </span>
                            )}
                            <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>{isBn ? item.timeEstBn : item.timeEstEn}</span>
                            </span>
                          </div>

                          <div className="block text-xs sm:text-base font-bold text-[#072444] leading-snug">
                            {isBn ? item.nameBn : item.nameEn}
                          </div>
                          <p className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-relaxed">
                            {isBn ? item.descBn : item.descEn}
                          </p>

                          {/* Price Tag & Quantity Stepper */}
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5"
                          >
                            <div className="text-xs">
                              <span className="text-slate-500 font-medium mr-1">
                                {isBn ? 'খরচ:' : 'Est:'}
                              </span>
                              <span className="text-xs sm:text-sm font-extrabold text-[#072444]">
                                {formatBDT(item.minPrice, isBn)} –{' '}
                                {formatBDT(item.maxPrice, isBn)}
                              </span>
                              <span className="text-[10px] sm:text-[11px] text-slate-400 ml-1">
                                / {isBn ? item.unitBn : item.unitEn}
                              </span>
                            </div>

                            {/* Stepper when selected and multiple quantities allowed */}
                            {isSelected && item.isQuantityAllowed && (
                              <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-xl border border-sky-300 shadow-sm">
                                <span className="text-[11px] font-bold text-slate-600 mr-0.5">
                                  {isBn ? 'দাঁত:' : 'Teeth:'}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => handleUpdateQty(item.id, -1, e)}
                                  disabled={currentQty <= (item.minQty || 1)}
                                  aria-label={`Decrease ${isBn ? item.nameBn : item.nameEn} quantity`}
                                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-sky-100 active:bg-sky-200 text-[#072444] disabled:opacity-40 flex items-center justify-center transition-colors min-h-[32px] min-w-[32px]"
                                >
                                  <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                                </button>
                                <span className="w-5 text-center text-xs font-black text-[#072444]">
                                  {isBn ? toBengaliNumber(currentQty) : currentQty}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => handleUpdateQty(item.id, 1, e)}
                                  disabled={currentQty >= (item.maxQty || 10)}
                                  aria-label={`Increase ${isBn ? item.nameBn : item.nameEn} quantity`}
                                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-sky-100 active:bg-sky-200 text-[#072444] disabled:opacity-40 flex items-center justify-center transition-colors min-h-[32px] min-w-[32px]"
                                >
                                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                                </button>
                              </div>
                            )}

                            {isSelected && currentQty > 1 && (
                              <div className="text-[11px] sm:text-xs font-bold text-sky-900 bg-sky-100/80 px-2 py-0.5 rounded-md">
                                {isBn ? 'সাবটোটাল: ' : 'Subtotal: '}
                                {formatBDT(itemMinTotal, isBn)} –{' '}
                                {formatBDT(itemMaxTotal, isBn)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: DESKTOP STICKY SUMMARY (5 cols) */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-gradient-to-br from-[#072444] via-[#0b335e] to-[#041a33] text-white p-5 sm:p-6 rounded-3xl shadow-xl shadow-sky-950/20 border border-sky-400/30 relative overflow-hidden">
              
              {/* Luminous background accent in card */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-cyan-300 border border-cyan-400/30 flex items-center justify-center shrink-0">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                      {t('calculator.summaryTitle')}
                    </h3>
                    <p className="text-xs text-sky-200/80">
                      {selectedItems.length} {t('calculator.selectedCount')}
                    </p>
                  </div>
                </div>

                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    title={t('calculator.clearAll')}
                    className="p-2 rounded-lg text-slate-300 hover:text-rose-300 hover:bg-white/10 active:scale-95 transition-all min-h-[36px]"
                    aria-label={t('calculator.clearAll')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Dynamic Cost Total Banner */}
              <div className="py-4 sm:py-5 text-center bg-white/5 rounded-2xl my-3.5 border border-white/10 backdrop-blur-sm">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                  {t('calculator.totalEstimate')}
                </span>
                <div className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                  {selectedItems.length === 0 ? (
                    <span className="text-slate-400 text-xl font-medium">৳ ০ – ০</span>
                  ) : (
                    <>
                      <span>{formatBDT(totalMin, isBn)}</span>
                      <span className="text-cyan-300 text-lg sm:text-2xl font-light mx-1.5">
                        –
                      </span>
                      <span>{formatBDT(totalMax, isBn)}</span>
                    </>
                  )}
                </div>
                <div className="mt-1 text-[11px] text-sky-200 flex items-center justify-center gap-1">
                  <span>{t('calculator.summarySubtitle')}</span>
                </div>
              </div>

              {/* Selected Items Itemized List */}
              <div className="space-y-2 mb-4 max-h-56 overflow-y-auto pr-1 scrollbar-thin">
                {selectedItems.length === 0 ? (
                  <div className="p-4 rounded-xl bg-white/5 text-center text-slate-300 text-xs">
                    <p className="font-semibold mb-1">
                      {t('calculator.emptyStateTitle')}
                    </p>
                    <p className="text-slate-400 text-[11px] mb-3">
                      {t('calculator.emptyStateDesc')}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMap({
                          consultation: { qty: 1 },
                          scaling: { qty: 1 },
                        })
                      }
                      className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition-all min-h-[44px] shadow-sm active:scale-95"
                    >
                      {t('calculator.selectSuggestedBtn')}
                    </button>
                  </div>
                ) : (
                  selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-white/10 border border-white/10 flex items-center justify-between text-xs"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="font-bold text-white truncate">
                          {isBn ? item.nameBn : item.nameEn}
                        </div>
                        <div className="text-[11px] text-sky-200">
                          {item.qty > 1 && (
                            <span className="text-cyan-300 font-semibold mr-1.5">
                              {isBn ? toBengaliNumber(item.qty) : item.qty} x
                            </span>
                          )}
                          {formatBDT(item.itemMin, isBn)} –{' '}
                          {formatBDT(item.itemMax, isBn)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggle(item.id)}
                        className="text-slate-400 hover:text-rose-300 p-2 rounded-lg transition-colors min-h-[36px]"
                        title={t('calculator.remove')}
                        aria-label={`Remove ${isBn ? item.nameBn : item.nameEn}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                {/* Send to WhatsApp */}
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  disabled={selectedItems.length === 0}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/30 transition-all min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <svg
                    className="w-5 h-5 fill-current shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>{t('calculator.btnWhatsapp')}</span>
                </button>

                {/* Book Appointment on Website */}
                <button
                  type="button"
                  onClick={handleBookWithEstimate}
                  disabled={selectedItems.length === 0}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-300 hover:from-sky-300 hover:to-cyan-200 active:scale-[0.98] text-[#072444] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all min-h-[46px] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
                >
                  <Calendar className="w-4 h-4 text-[#072444] shrink-0" />
                  <span>{t('calculator.btnBook')}</span>
                </button>

                {/* Direct Phone Call Link */}
                <a
                  href={`tel:${clinicData.phoneRaw}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 active:bg-white/20 text-sky-100 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors min-h-[44px]"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  <span>
                    {t('calculator.callDirect')}{' '}
                    <strong className="text-white underline ml-1">
                      {clinicData.phone}
                    </strong>
                  </span>
                </a>
              </div>

              {/* Disclaimer Notice */}
              <div className="mt-4 pt-3.5 border-t border-white/10 flex items-start gap-2 text-[11px] text-slate-300/80 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                <span>{t('calculator.disclaimer')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE DOCKED LIVE SUMMARY STRIP (Appears on Mobile < 1024px) */}
      {/* Pinned comfortably right above MobileBottomBar */}
      {/* ========================================================= */}
      {selectedItems.length > 0 && (
        <aside
          aria-label={isBn ? 'মোবাইল খরচের হিসাব' : 'Mobile cost estimate summary'}
          className="lg:hidden fixed bottom-[68px] left-3 right-3 z-40 bg-gradient-to-r from-[#072444] via-[#0b335e] to-[#072444] text-white p-3 rounded-2xl shadow-2xl border border-cyan-400/30 backdrop-blur-xl animate-fade-in"
        >
          <div className="flex items-center justify-between gap-2.5">
            <div
              onClick={() => setMobileSheetOpen(true)}
              className="flex-1 min-w-0 cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-[10px] text-cyan-300 font-bold uppercase tracking-wider">
                <Calculator className="w-3 h-3 text-cyan-300" />
                <span>
                  {selectedItems.length} {t('calculator.selectedCount')}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-sky-200 underline flex items-center gap-0.5">
                  {isBn ? 'তালিকা দেখুন' : 'View breakdown'}
                  <ChevronUp className="w-3 h-3" />
                </span>
              </div>
              <div className="text-sm font-black text-white truncate">
                {formatBDT(totalMin, isBn)} – {formatBDT(totalMax, isBn)}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                aria-label="Send estimate via WhatsApp"
                className="w-10 h-10 rounded-xl bg-[#25D366] active:bg-[#1fa952] text-white flex items-center justify-center shadow-md min-h-[40px] min-w-[40px]"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleBookWithEstimate}
                className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 active:scale-95 text-[#072444] font-black text-xs min-h-[40px] flex items-center gap-1 shadow-md"
              >
                <span>{isBn ? 'বুক করুন' : 'Book'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* ========================================================= */}
      {/* MOBILE BOTTOM SHEET / FULL ESTIMATE MODAL */}
      {/* ========================================================= */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-calc-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-[#072444] text-white rounded-t-3xl sm:rounded-3xl p-5 border border-sky-400/40 shadow-2xl max-h-[85vh] flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-cyan-300 flex items-center justify-center">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h3
                    id="mobile-calc-modal-title"
                    className="text-base font-bold text-white"
                  >
                    {t('calculator.summaryTitle')}
                  </h3>
                  <p className="text-[11px] text-sky-200">
                    {selectedItems.length} {t('calculator.selectedCount')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close estimate details"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center min-h-[36px] min-w-[36px]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Total Cost Box */}
            <div className="py-3 px-4 bg-white/5 rounded-2xl my-3 border border-white/10 text-center shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                {t('calculator.totalEstimate')}
              </span>
              <div className="text-2xl font-black text-white mt-0.5">
                {formatBDT(totalMin, isBn)} – {formatBDT(totalMax, isBn)}
              </div>
              <div className="text-[11px] text-sky-200 mt-0.5">
                {t('calculator.summarySubtitle')}
              </div>
            </div>

            {/* Itemized List (Scrollable) */}
            <div className="space-y-2 overflow-y-auto pr-1 my-1 flex-1 scrollbar-thin">
              {selectedItems.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-white/10 border border-white/10 flex items-center justify-between text-xs"
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="font-bold text-white truncate">
                      {isBn ? item.nameBn : item.nameEn}
                    </div>
                    <div className="text-[11px] text-sky-200">
                      {item.qty > 1 && (
                        <span className="text-cyan-300 font-semibold mr-1.5">
                          {isBn ? toBengaliNumber(item.qty) : item.qty} x
                        </span>
                      )}
                      {formatBDT(item.itemMin, isBn)} –{' '}
                      {formatBDT(item.itemMax, isBn)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    className="text-slate-400 hover:text-rose-300 p-2 rounded-lg min-h-[36px]"
                    aria-label={`Remove ${isBn ? item.nameBn : item.nameEn}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-white/10 space-y-2 shrink-0">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] active:bg-[#1fa952] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>{t('calculator.btnWhatsapp')}</span>
              </button>

              <button
                type="button"
                onClick={handleBookWithEstimate}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 active:scale-95 text-[#072444] font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md min-h-[46px]"
              >
                <Calendar className="w-4 h-4 text-[#072444]" />
                <span>{t('calculator.btnBook')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
