import React from 'react';
import { Award, Calendar, Clock, Sparkles } from 'lucide-react';
import { doctorsData } from '../data/doctors';
import { useLanguage } from '../i18n/LanguageContext';
import { getAssetUrl } from '../utils/assets';

export default function Doctors({ onSelectDoctor }) {
  const { t, isBn } = useLanguage();

  const handleBookDoctor = (doctorId) => {
    if (onSelectDoctor) {
      onSelectDoctor(doctorId);
    }
    const appointmentEl = document.getElementById('appointment');
    if (appointmentEl) {
      appointmentEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isSingleDoctor = doctorsData.length === 1;

  return (
    <section
      id="doctors"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#8DD0F5]/20 via-[#78C4EF]/08 to-slate-50/70 border-y border-[#8DD0F5]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#072444] bg-[#8DD0F5]/30 px-3.5 py-1 rounded-full border border-[#78C4EF]/60 shadow-sm inline-block mb-3">
            {t('doctors.subtitle')}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#072444] tracking-tight mb-4">
            {t('doctors.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('doctors.desc')}
          </p>
        </div>

        {/* Doctors Showcase */}
        <div
          className={`grid grid-cols-1 ${
            isSingleDoctor ? 'max-w-4xl' : 'md:grid-cols-2 max-w-5xl'
          } gap-8 mx-auto`}
        >
          {doctorsData.map((doctor) => {
            const name = isBn ? doctor.nameBn : doctor.name;
            const title = isBn ? doctor.titleBn : doctor.title;
            const degree = isBn ? doctor.degreeBn : doctor.degree;
            const speciality = isBn ? doctor.specialityBn : doctor.speciality;
            const availability = isBn ? doctor.availabilityBn : doctor.availability;
            const bio = isBn ? doctor.bioBn : doctor.bio;
            const bmdc = isBn ? doctor.bmdcRegNoBn : doctor.bmdcRegNo;

            return (
              <div
                key={doctor.id}
                className={`group relative bg-white/95 rounded-3xl overflow-hidden border border-[#8DD0F5]/55 shadow-[0_10px_35px_rgba(7,36,68,0.08)] hover:shadow-[0_22px_48px_rgba(74,155,218,0.2)] hover:border-[#4A9BDA] transition-all duration-300 ${
                  isSingleDoctor
                    ? 'grid grid-cols-1 md:grid-cols-12'
                    : 'flex flex-col justify-between'
                }`}
              >
                {/* Top Luminous Sky Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#072444] via-[#4A9BDA] to-[#8DD0F5] z-20" />

                {/* Large Studio Portrait Container */}
                <div
                  className={`relative bg-gradient-to-b from-slate-800 via-slate-900 to-[#072444] overflow-hidden ${
                    isSingleDoctor
                      ? 'md:col-span-5 aspect-[4/4.1] md:aspect-auto md:min-h-[430px]'
                      : 'aspect-[4/4.2] w-full'
                  }`}
                >
                  {/* Soft ambient glow behind portrait */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(141,208,245,0.2),transparent_70%)] pointer-events-none z-10" />

                  <img
                    src={getAssetUrl(doctor.photo)}
                    alt={`${name} - ${title}`}
                    width="600"
                    height="650"
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_18%] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />

                  {/* Subtle bottom gradient for clean editorial framing */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#072444]/85 via-[#072444]/30 to-transparent pointer-events-none z-10" />

                  {/* Floating BMDC Registered Badge */}
                  <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-bold text-[#072444] border border-sky-200 flex items-center gap-1.5 shadow-md">
                    <Award className="w-3.5 h-3.5 text-[#4A9BDA] shrink-0" />
                    <span>{t('hero.trustChip2')}</span>
                  </div>

                  {/* Subtle Studio Nameplate Overlay at Bottom of Portrait */}
                  <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between text-white">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-semibold">
                      <Sparkles className="w-3 h-3 text-cyan-200 shrink-0" />
                      <span>{isBn ? 'কনসালটেন্ট ডেন্টাল সার্জন' : 'Lead Dental Surgeon'}</span>
                    </div>
                  </div>
                </div>

                {/* Doctor Details & CTA Column */}
                <div
                  className={`p-6 sm:p-8 flex flex-col justify-between ${
                    isSingleDoctor ? 'md:col-span-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-[11px] font-bold text-[#072444] bg-[#8DD0F5]/25 border border-[#78C4EF]/50 px-3 py-1 rounded-full">
                        {bmdc}
                      </span>
                      <span className="text-[11px] font-semibold text-sky-800 bg-sky-50 border border-sky-200/80 px-3 py-1 rounded-full">
                        {degree}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-[1.7rem] font-extrabold text-[#072444] group-hover:text-[#0284c7] transition-colors leading-tight">
                      {name}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-[#4A9BDA] mt-0.5">
                      {title}
                    </p>

                    <p className="text-xs font-semibold text-slate-500 mt-2.5 pb-3 border-b border-slate-100">
                      {speciality}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed my-4 font-normal">
                      {bio}
                    </p>

                    {/* Schedule availability */}
                    <div className="flex items-start sm:items-center gap-2.5 text-xs font-semibold text-[#072444] bg-[#8DD0F5]/15 border border-[#8DD0F5]/45 rounded-2xl p-3.5 mb-6">
                      <Clock className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5 sm:mt-0" />
                      <span>{availability}</span>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleBookDoctor(doctor.id)}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#072444] via-[#0c3966] to-[#4A9BDA] hover:from-[#4A9BDA] hover:to-[#072444] active:scale-[0.98] rounded-2xl sm:rounded-full shadow-lg shadow-[#4A9BDA]/25 hover:shadow-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A9BDA] min-h-[48px]"
                    >
                      <Calendar className="w-4 h-4 text-cyan-200 shrink-0" />
                      <span>
                        {isBn
                          ? `${name} এর সাথে অ্যাপয়েন্টমেন্ট`
                          : `Book with ${name}`}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
