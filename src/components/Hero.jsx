import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Phone,
  MessageCircle,
  ArrowUpRight,
  MapPin,
  ArrowDown,
  Sparkles,
  Smile,
  Scan,
  ShieldCheck,
  Award,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { clinicData } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import { useOpenNow } from '../hooks/useOpenNow';
import { generateGeneralWhatsAppUrl } from '../utils/whatsapp';
import { getAssetUrl } from '../utils/assets';

export default function Hero() {
  const { t, isBn, language } = useLanguage();
  const openStatus = useOpenNow();
  const whatsappUrl = generateGeneralWhatsAppUrl(language);
  const prefersReducedMotion = useReducedMotion();

  // 6 Rich Curated Dental Showcase Cards for the 3D Orbiting Cylinder
  const heroSlides = [
    {
      id: 'tooth',
      num: isBn ? 'সেবা ০১' : 'Care 01',
      image: '/images/hero-perfect-tooth.jpg',
      alt: 'Precision 3D CAD/CAM anatomical molar tooth model',
      icon: Sparkles,
      iconColor: 'text-cyan-300',
      gradient: 'from-cyan-950/55 via-sky-950/45 to-slate-950/90',
      glow: 'from-cyan-400/25 via-transparent to-transparent',
      title: isBn ? '৩ডি ডিজিটাল ডেন্টাল প্ল্যানিং' : '3D Digital Smile Precision',
      desc: isBn
        ? 'নিখুঁত মাপ ও আধুনিক ক্যাড-ক্যাম প্রযুক্তিতে প্রাকৃতিক দাঁতের মতো ক্যাপ ও চিকিৎসা।'
        : 'Exact digital measurements and modern CAD/CAM planning for natural-feeling restorations.',
    },
    {
      id: 'dentist',
      num: isBn ? 'কনসালটেন্ট' : 'Doctor',
      image: '/images/dr-arifa-rahman.jpg',
      alt: 'Dr. Arifa Rahman - BMDC Registered Dental Surgeon',
      isPortrait: true,
      icon: Stethoscope,
      iconColor: 'text-cyan-200',
      gradient: 'from-transparent via-slate-950/20 to-[#072444]/95',
      glow: 'from-sky-400/20 via-transparent to-transparent',
      title: isBn ? 'ডাঃ আরিফা রহমান' : 'Dr. Arifa Rahman',
      desc: isBn
        ? 'বিডিএস, পিজিটি • বিএমডিসি নিবন্ধিত ডেন্টাল সার্জন ও কনসালটেন্ট।'
        : 'BDS, PGT • BMDC Registered Dental Surgeon & Lead Consultant.',
    },
    {
      id: 'smile',
      num: isBn ? 'সেবা ০৩' : 'Care 03',
      image: '/images/hero-patient-smile.jpg',
      alt: 'Radiant healthy confident patient smile',
      icon: Smile,
      iconColor: 'text-amber-300',
      gradient: 'from-amber-950/50 via-rose-950/45 to-slate-950/90',
      glow: 'from-amber-400/25 via-transparent to-transparent',
      title: isBn ? 'স্বাভাবিক ও উজ্জ্বল হাসি' : 'Natural Confident Smiles',
      desc: isBn
        ? 'লেজার হোয়াইটেনিং ও নান্দনিক ফিলিংয়ের মাধ্যমে ফিরিয়ে আনুন আত্মবিশ্বাসী হাসি।'
        : 'In-office whitening and tooth-colored composite care tailored to match your natural shade.',
    },
    {
      id: 'checkup',
      num: isBn ? 'সেবা ০৪' : 'Care 04',
      image: '/images/hero-caring-checkup.jpg',
      alt: 'Gentle dentist consulting patient in clinic',
      icon: Scan,
      iconColor: 'text-sky-300',
      gradient: 'from-sky-950/55 via-blue-950/45 to-slate-950/90',
      glow: 'from-sky-400/25 via-transparent to-transparent',
      title: isBn ? 'যত্নশীল চেকআপ ও পরামর্শ' : 'Gentle Checkup & Care',
      desc: isBn
        ? 'দাঁত ও মাড়ির সূক্ষ্ম পরীক্ষা ও রোগীর সাথে সহজ ভাষায় বিস্তারিত চিকিৎসা পরামর্শ।'
        : 'Thorough chairside oral examination and clear, transparent consultation for every patient.',
    },
    {
      id: 'sterile',
      num: isBn ? 'সেবা ০৫' : 'Care 05',
      image: '/images/hero-sterile-tech.jpg',
      alt: 'Sterile autoclave sealed instruments in modern clinic operatory',
      icon: ShieldCheck,
      iconColor: 'text-indigo-300',
      gradient: 'from-indigo-950/55 via-slate-900/50 to-slate-950/90',
      glow: 'from-indigo-400/25 via-transparent to-transparent',
      title: isBn ? '১০০% জীবাণুমুক্ত যন্ত্রপাতি' : '100% Class-B Sterilization',
      desc: isBn
        ? 'প্রতিটি রোগীর জন্য আলাদা সিল করা অটোক্লেভড যন্ত্রপাতি ও হাসপাতাল-মানের স্বাস্থ্যবিধি।'
        : 'Sealed individual instrument pouches sterilized in hospital-grade Class-B autoclaves.',
    },
    {
      id: 'clinic',
      num: isBn ? 'সেবা ০৬' : 'Care 06',
      image: '/images/hero-cover.jpg',
      alt: 'Modern comfortable dental operatory suite at Abrar Active Dental',
      icon: Award,
      iconColor: 'text-cyan-200',
      gradient: 'from-[#072444]/60 via-sky-950/50 to-slate-950/90',
      glow: 'from-cyan-300/25 via-transparent to-transparent',
      title: isBn ? 'আধুনিক ডেন্টাল অপারোটরি' : 'Modern Comfortable Suite',
      desc: isBn
        ? 'মিরপুর কালশীতে শান্ত, পরিচ্ছন্ন ও শিশু-বান্ধব পরিবেশে পরিবারের সবার পূর্ণাঙ্গ সেবা।'
        : 'Calm, hygienic operatory suite in Kalshi, Mirpur-12 designed for adults and children.',
    },
  ];

  const totalSlides = heroSlides.length;
  const angleStep = 360 / totalSlides; // 60deg per card

  // Start at -30deg so two angled front cards frame the center back card on load
  const [rotationDeg, setRotationDeg] = useState(-30);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  // Responsive cylinder geometry
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const geometry =
    viewportWidth < 480
      ? { cardW: 180, cardH: 250, radius: 175, perspective: 900, stageH: 290 }
      : viewportWidth < 768
      ? { cardW: 214, cardH: 290, radius: 220, perspective: 1050, stageH: 330 }
      : { cardW: 248, cardH: 332, radius: 268, perspective: 1200, stageH: 378 };

  // Refs for smooth animation & pointer drag
  const rotationRef = useRef(-30);
  const targetRotationRef = useRef(null);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(-30);
  const dragMovedRef = useRef(false);

  // Compute nearest front slide index from any angle
  const getFrontIndexFromAngle = useCallback(
    (deg) => {
      const normalized = (((-deg / angleStep) % totalSlides) + totalSlides) % totalSlides;
      return Math.round(normalized) % totalSlides;
    },
    [angleStep, totalSlides]
  );

  // Continuous smooth 3D orbit animation loop
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetRotationRef.current !== null) {
        // Smooth ease toward clicked/selected card target angle
        const diff = targetRotationRef.current - rotationRef.current;
        if (Math.abs(diff) < 0.15) {
          rotationRef.current = targetRotationRef.current;
          targetRotationRef.current = null;
        } else {
          rotationRef.current += diff * Math.min(1, dt * 8);
        }
        setRotationDeg(rotationRef.current);
        setActiveIndex(getFrontIndexFromAngle(rotationRef.current));
      } else if (
        !prefersReducedMotion &&
        !isHovered &&
        !isUserPaused &&
        !draggingRef.current
      ) {
        // Gentle continuous orbit (~11 degrees per second)
        rotationRef.current -= dt * 11;
        setRotationDeg(rotationRef.current);
        const frontIdx = getFrontIndexFromAngle(rotationRef.current);
        setActiveIndex(frontIdx);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isHovered, isUserPaused, getFrontIndexFromAngle]);

  // Smoothly rotate cylinder so a specific slide faces front
  const rotateToSlide = useCallback(
    (index, announceChange = true) => {
      const desiredMod = -index * angleStep;
      const current = rotationRef.current;
      // Shortest angular path
      let delta = ((desiredMod - current) % 360 + 540) % 360 - 180;
      targetRotationRef.current = current + delta;
      setActiveIndex(index);

      if (announceChange) {
        setAnnouncement(
          isBn
            ? `স্লাইড ${index + 1} / ${totalSlides}: ${heroSlides[index].title}`
            : `Slide ${index + 1} of ${totalSlides}: ${heroSlides[index].title}`
        );
      }
    },
    [angleStep, isBn, totalSlides]
  );

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + totalSlides) % totalSlides;
    rotateToSlide(prevIdx, true);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % totalSlides;
    rotateToSlide(nextIdx, true);
  };

  // Pointer drag / swipe handlers on the 3D stage
  const handlePointerDown = (e) => {
    if (e.target.closest('button, a')) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    targetRotationRef.current = null;
    dragStartXRef.current = e.clientX;
    dragStartRotRef.current = rotationRef.current;
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      dragMovedRef.current = true;
    }
    const nextRot = dragStartRotRef.current + dx * 0.35;
    rotationRef.current = nextRot;
    setRotationDeg(nextRot);
    setActiveIndex(getFrontIndexFromAngle(nextRot));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleBookClick = (e) => {
    e.preventDefault();
    const appointmentEl = document.getElementById('appointment');
    if (appointmentEl) {
      appointmentEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollExplore = () => {
    const target =
      document.getElementById('services') || document.getElementById('why-us');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Giant background marquee text passing behind the 3D rotating cards (just like the reference)
  const bgMarqueeText = isBn
    ? 'আধুনিক ও জীবাণুমুক্ত ডেন্টাল কেয়ার • আপনার সুস্থ ও সুন্দর হাসির বিশ্বস্ত সঙ্গী • '
    : 'Modern Hygienic Dentistry • Radiant & Confident Smiles • ';

  return (
    <section
      id="hero"
      aria-label="Hero Section"
      className="relative min-h-[calc(100vh-64px)] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#4A9BDA] via-[#78C4EF] to-[#8DD0F5] text-white pt-4 sm:pt-6 pb-3 sm:pb-4 selection:bg-brand-900 selection:text-white"
    >
      {/* Accessible H1 for SEO & screen readers without visual clutter */}
      <h1 className="sr-only">
        {isBn ? clinicData.nameBn : clinicData.name} — {t('hero.minimalTitle2')}
      </h1>
      {/* Luminous Ambient Radial Glow Behind 3D Stage */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 62% at 50% 52%, rgba(255, 255, 255, 0.44) 0%, rgba(165, 222, 255, 0.22) 52%, transparent 80%)',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-slate-900/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between items-center text-center">
        
        {/* ========================================================= */}
        {/* TOP STATUS & LOCATION PILL (Minimal) */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 relative z-30"
        >
          {/* Live Open / Closed Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md border border-white/30 shadow-sm text-white">
            <span className="relative flex h-2 w-2 shrink-0">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  openStatus.isOpen ? 'bg-emerald-300' : 'bg-amber-300'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  openStatus.isOpen ? 'bg-emerald-300' : 'bg-amber-300'
                }`}
              />
            </span>
            <span className="font-bold text-white tracking-wide">
              {isBn ? openStatus.labelBn : openStatus.labelEn}
            </span>
            <span className="text-white/50">·</span>
            <span className="text-white/90 font-normal text-[11px]">
              {isBn ? openStatus.detailBn : openStatus.detailEn}
            </span>
          </div>

          {/* Location Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/15 backdrop-blur-md text-white border border-white/25 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
            <span>{isBn ? 'কালশী, মিরপুর ১২' : 'Kalshi, Mirpur-12'}</span>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* 3D ROTATING CYLINDER CAROUSEL + GIANT BACKGROUND MARQUEE  */}
        {/* ========================================================= */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={isBn ? 'ক্লিনিক ও চিকিৎসা প্রদর্শনী স্লাইডার' : 'Clinic and treatment showcase carousel'}
          className="relative w-full my-auto py-1 flex flex-col items-center justify-center"
        >
          {/* Giant Background Horizontal Text Marquee Passing Behind 3D Cylinder */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden pointer-events-none select-none z-0"
          >
            <div className="animate-marquee-bg whitespace-nowrap flex items-center">
              {[0, 1, 2, 3].map((copy) => (
                <span
                  key={copy}
                  className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight px-4 bg-gradient-to-r from-[#072444]/35 via-white/75 to-[#072444]/35 bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(255,255,255,0.25)]"
                >
                  {bgMarqueeText}
                </span>
              ))}
            </div>
          </div>

          {/* 3D Perspective Stage */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handlePointerUp();
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full flex items-center justify-center z-20 cursor-grab active:cursor-grabbing select-none"
            style={{
              height: `${geometry.stageH}px`,
              perspective: `${geometry.perspective}px`,
              touchAction: 'pan-y',
            }}
          >
            {/* 3D Rotating Cylinder Ring */}
            <div
              className="relative preserve-3d flex items-center justify-center"
              style={{
                width: `${geometry.cardW}px`,
                height: `${geometry.cardH}px`,
              }}
            >
              {heroSlides.map((slide, idx) => {
                const cardAngle = idx * angleStep + rotationDeg;
                // Normalized relative angle [-180, 180]
                const relAngle = ((cardAngle % 360) + 540) % 360 - 180;
                const rad = (relAngle * Math.PI) / 180;
                const cosVal = Math.cos(rad); // 1 = dead front, -1 = dead back
                const isFrontHalf = cosVal > 0.08;
                const Icon = slide.icon;

                // Subtle depth fade on rear cards so front cards stand out crisply
                const cardOpacity = isFrontHalf
                  ? 0.9 + 0.1 * cosVal
                  : 0.48 + 0.25 * (1 + cosVal);

                return (
                  <div
                    key={slide.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${totalSlides}: ${slide.title}`}
                    onClick={() => {
                      if (!dragMovedRef.current) {
                        rotateToSlide(idx, true);
                      }
                    }}
                    className="absolute inset-0 rounded-[24px] overflow-hidden border border-white/30 shadow-[0_22px_50px_rgba(7,36,68,0.38)] cursor-pointer transition-opacity duration-150"
                    style={{
                      transform: `rotateY(${cardAngle}deg) translateZ(${geometry.radius}px)`,
                      backfaceVisibility: 'visible',
                      opacity: cardOpacity,
                      willChange: 'transform',
                    }}
                  >
                    {/* Photographic Background */}
                    <img
                      src={getAssetUrl(slide.image)}
                      alt={slide.alt}
                      draggable="false"
                      loading="eager"
                      className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
                        slide.isPortrait ? 'object-[50%_15%]' : 'object-center'
                      }`}
                    />

                    {/* Rich Card Gradient Overlay (Inspired by Reference Aesthetic) */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-b ${slide.gradient} pointer-events-none`}
                    />

                    {/* Top Corner Soft Light Sheen */}
                    <div
                      className={`absolute -top-10 -right-10 w-44 h-44 rounded-full bg-gradient-to-br ${slide.glow} blur-2xl pointer-events-none`}
                    />

                    {/* Card Content */}
                    <div className="relative z-10 h-full flex flex-col justify-end gap-2.5 p-4 sm:p-5 text-left">
                      {/* Icon + Title + Description */}
                      <div className={slide.isPortrait ? 'mt-auto pt-2' : 'my-auto pt-2'}>
                        {!slide.isPortrait && (
                          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center mb-2.5 shadow-inner">
                            <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${slide.iconColor}`} />
                          </div>
                        )}
                        <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug tracking-tight mb-1 drop-shadow-sm">
                          {slide.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed line-clamp-3">
                          {slide.desc}
                        </p>
                      </div>

                      {/* Subtle Bottom Accent Bar */}
                      <div className="h-0.5 w-10 rounded-full bg-gradient-to-r from-cyan-300 to-transparent opacity-80" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Screen-reader polite status region for explicit slide changes */}
          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>

          {/* Compact Accessible Carousel Controls (Prev / Dots / Next / Play-Pause) */}
          <div className="relative z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/50 backdrop-blur-md border border-white/25 shadow-md mt-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isBn ? 'আগের স্লাইড' : 'Previous slide'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <nav
              aria-label={isBn ? 'স্লাইড নির্বাচন করুন' : 'Choose a slide'}
              className="flex items-center gap-0.5 px-0.5"
            >
              {heroSlides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => rotateToSlide(idx, true)}
                    aria-label={
                      isBn
                        ? `স্লাইড ${idx + 1}: ${slide.title}`
                        : `Go to slide ${idx + 1}: ${slide.title}`
                    }
                    aria-current={isActive ? 'true' : undefined}
                    className="min-w-[24px] min-h-[24px] px-1 flex items-center justify-center rounded-full touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 bg-white ring-1 ring-white/80 shadow-[0_0_8px_rgba(255,255,255,0.85)]'
                          : 'w-2 bg-white/40 hover:bg-white/75'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleNext}
              aria-label={isBn ? 'পরের স্লাইড' : 'Next slide'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setIsUserPaused((p) => !p)}
                aria-label={
                  isUserPaused
                    ? isBn
                      ? 'স্লাইডার চালু করুন'
                      : 'Resume rotation'
                    : isBn
                    ? 'স্লাইডার থামান'
                    : 'Pause rotation'
                }
                className="w-8 h-8 rounded-full flex items-center justify-center text-cyan-200 hover:text-white hover:bg-white/15 border-l border-white/15 pl-1 transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isUserPaused ? (
                  <Play className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>

          {/* Primary Centered Action Button & Contact Row */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center gap-2 z-30 mt-2.5"
          >
            {/* Main "Book a Consultation" Pill Button */}
            <a
              href="#appointment"
              onClick={handleBookClick}
              className="inline-flex items-center justify-center gap-2 px-8 py-2.5 sm:py-3 text-sm sm:text-base font-bold text-white bg-[#072444] hover:bg-[#0c3966] active:scale-95 rounded-full shadow-[0_12px_28px_rgba(7,36,68,0.38)] hover:shadow-[0_16px_34px_rgba(7,36,68,0.5)] hover:scale-105 transition-all min-h-[44px] border border-cyan-300/30"
            >
              <Calendar className="w-4 h-4 text-cyan-200" />
              <span>{t('hero.minimalCta')}</span>
            </a>

            {/* Quick Contact Buttons Row */}
            <div className="hidden sm:flex items-center gap-2">
              <a
                href={`tel:${clinicData.phoneRaw}`}
                aria-label="Call Clinic"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-950 bg-white/45 hover:bg-white/65 backdrop-blur-md border border-white/60 shadow-sm hover:scale-105 active:scale-95 transition-all min-h-[44px]"
              >
                <Phone className="w-3.5 h-3.5 text-slate-950" />
                <span>{t('hero.ctaCall')}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-emerald-950 bg-emerald-100/75 hover:bg-emerald-100/95 backdrop-blur-md border border-emerald-300/60 shadow-sm hover:scale-105 active:scale-95 transition-all min-h-[44px]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3 h-3 text-emerald-700" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ========================================================= */}
        {/* MINIMAL BOTTOM BAR: Metric Stats, Services & Scroll Explore */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="w-full pt-1.5 sm:pt-2 pb-0.5 border-t border-white/25 flex flex-col md:flex-row items-center justify-between gap-2 text-white relative z-30"
        >
          {/* Bottom Left: Patient Metric */}
          <div className="text-center md:text-left">
            <p className="text-xl sm:text-2xl font-black text-white tracking-tight font-display leading-tight drop-shadow-sm">
              {t('hero.minimalBottomStatsNum')}
            </p>
            <p className="text-xs text-white/90 font-medium">
              {t('hero.minimalBottomStatsLabel')}
            </p>
          </div>

          {/* Bottom Center: Key Clinical Pillars */}
          <div className="text-center">
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-white/90 drop-shadow-sm">
              {t('hero.minimalServicesList')}
            </p>
          </div>

          {/* Bottom Right: Circular "SCROLL TO EXPLORE" Trigger */}
          <button
            type="button"
            onClick={handleScrollExplore}
            aria-label={t('hero.minimalScroll')}
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-100 transition-colors focus:outline-none min-h-[36px]"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/60 flex items-center justify-center text-white group-hover:border-white group-hover:scale-110 transition-all">
              <ArrowDown className="w-3.5 h-3.5 text-white animate-bounce" />
            </div>
            <span className="text-[10px] sm:text-[11px] drop-shadow-sm">
              {t('hero.minimalScroll')}
            </span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
