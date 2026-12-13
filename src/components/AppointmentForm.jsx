import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle,
  MessageSquare,
  AlertCircle,
  PhoneCall,
  ExternalLink,
  Sparkles,
  X,
} from 'lucide-react';
import { clinicData } from '../data/clinic';
import { servicesData } from '../data/services';
import { doctorsData } from '../data/doctors';
import { useLanguage } from '../i18n/LanguageContext';
import { validateBangladeshiPhone } from '../utils/validators';
import { generateWhatsAppUrl } from '../utils/whatsapp';

export default function AppointmentForm({
  initialService = '',
  initialDoctor = '',
  initialNotes = '',
}) {
  const { t, isBn, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '5:00 PM – 7:00 PM (Evening)',
    service: initialService,
    doctor: initialDoctor,
    notes: initialNotes,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState(null);

  // Sync props if user clicked "Book this" on service, doctor cards, or calculator
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialDoctor) {
      setFormData((prev) => ({ ...prev, doctor: initialDoctor }));
    }
  }, [initialDoctor]);

  useEffect(() => {
    if (initialNotes) {
      setFormData((prev) => ({ ...prev, notes: initialNotes }));
    }
  }, [initialNotes]);

  // Today string for date input min attribute
  const todayStr = new Date().toISOString().split('T')[0];

  const quickTimeSlots = [
    {
      id: '5-7pm',
      value: '5:00 PM – 7:00 PM (Evening)',
      labelEn: '5:00 PM – 7:00 PM (Evening)',
      labelBn: 'বিকাল ৫:০০ – সন্ধ্যা ৭:০০',
    },
    {
      id: '7-9pm',
      value: '7:00 PM – 9:00 PM (Night)',
      labelEn: '7:00 PM – 9:00 PM (Night)',
      labelBn: 'সন্ধ্যা ৭:০০ – রাত ৯:০০',
    },
    {
      id: '9-10pm',
      value: '9:00 PM – 10:00 PM (Late Night)',
      labelEn: '9:00 PM – 10:00 PM (Late)',
      labelBn: 'রাত ৯:০০ – রাত ১০:০০',
    },
    {
      id: 'fri',
      value: 'Friday 4:00 PM – 9:00 PM',
      labelEn: 'Friday 4:00 PM – 9:00 PM',
      labelBn: 'শুক্রবার বিকাল ৪:০০ – রাত ৯:০০',
    },
  ];

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t('appointment.errors.nameRequired');
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('appointment.errors.phoneRequired');
    } else if (!validateBangladeshiPhone(formData.phone)) {
      newErrors.phone = t('appointment.errors.phoneInvalid');
    }

    if (!formData.date) {
      newErrors.date = t('appointment.errors.dateRequired');
    }

    if (!formData.service) {
      newErrors.service = t('appointment.errors.serviceRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSelectSlot = (slotValue) => {
    setFormData((prev) => ({ ...prev, time: slotValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const selectedService = servicesData.find((s) => s.id === formData.service);
      const selectedDoctor = doctorsData.find((d) => d.id === formData.doctor);
      const serviceLabel = selectedService
        ? (isBn ? selectedService.titleBn : selectedService.titleEn)
        : formData.service;
      const doctorLabel = selectedDoctor
        ? (isBn ? selectedDoctor.nameBn : selectedDoctor.name)
        : formData.doctor;

      const whatsappUrl = generateWhatsAppUrl({
        ...formData,
        service: serviceLabel,
        doctor: doctorLabel,
        language,
      });

      // Open WhatsApp link
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      // Set state to show reassuring success modal
      setSubmittedWhatsAppUrl(whatsappUrl);
    } catch (err) {
      console.error('Failed to prepare appointment:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="appointment"
      className="py-12 sm:py-20 bg-gradient-to-b from-[#8DD0F5]/25 via-sky-50/50 to-white"
    >
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#072444] bg-[#8DD0F5]/30 px-3.5 py-1 rounded-full border border-[#78C4EF]/60 shadow-sm inline-block mb-2.5">
            {t('appointment.subtitle')}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#072444] tracking-tight mb-2.5">
            {t('appointment.title')}
          </h2>
          <p className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto px-2">
            {t('appointment.desc')}
          </p>
        </div>

        {/* Appointment Form Card - Mobile First Spacing */}
        <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-[#8DD0F5]/50 shadow-[0_12px_40px_rgba(74,155,218,0.12)]">
          
          {/* Estimated note alert if coming from cost estimation */}
          {formData.notes && (formData.notes.includes('Estimate') || formData.notes.includes('এস্টিমেট')) && (
            <div className="mb-6 p-3.5 rounded-xl bg-sky-50 border border-sky-200/90 text-xs sm:text-sm text-sky-950 flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block text-[#072444]">
                    {isBn ? 'আনুমানিক খরচের হিসাব যুক্ত হয়েছে:' : 'Treatment Estimate Included:'}
                  </strong>
                  <span className="text-slate-600 text-xs">{formData.notes}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, notes: '' }))}
                aria-label="Remove estimate note"
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-bold text-[#072444] mb-1.5"
                >
                  {t('appointment.nameLabel')}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('appointment.namePlaceholder')}
                    className={`w-full pl-10 sm:pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 min-h-[48px] ${
                      errors.name
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400 text-rose-900'
                        : 'border-slate-300 focus:border-sky-400 focus:ring-sky-400 text-slate-900'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone Number (BD Format) with inputMode="tel" */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs sm:text-sm font-bold text-[#072444] mb-1.5"
                >
                  {t('appointment.phoneLabel')}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t('appointment.phonePlaceholder')}
                    className={`w-full pl-10 sm:pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 min-h-[48px] ${
                      errors.phone
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400 text-rose-900'
                        : 'border-slate-300 focus:border-sky-400 focus:ring-sky-400 text-slate-900'
                    }`}
                  />
                </div>
                {errors.phone ? (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-slate-400">
                    {isBn ? 'উদাহরণ: 01718-768931' : 'Format: 01XXXXXXXXX'}
                  </p>
                )}
              </div>

              {/* Service Selection */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="service"
                  className="block text-xs sm:text-sm font-bold text-[#072444] mb-1.5"
                >
                  {t('appointment.serviceLabel')}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-3 rounded-xl border text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 min-h-[48px] bg-white text-slate-900 ${
                    errors.service
                      ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                      : 'border-slate-300 focus:border-sky-400 focus:ring-sky-400'
                  }`}
                >
                  <option value="">
                    {isBn
                      ? '-- একটি সেবা নির্বাচন করুন --'
                      : '-- Choose a Treatment --'}
                  </option>
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.id}>
                      {isBn ? s.titleBn : s.titleEn}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>

              {/* Preferred Date */}
              <div>
                <label
                  htmlFor="date"
                  className="block text-xs sm:text-sm font-bold text-[#072444] mb-1.5"
                >
                  {t('appointment.dateLabel')}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="date"
                    name="date"
                    min={todayStr}
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-3 rounded-xl border text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 min-h-[48px] bg-white text-slate-900 ${
                      errors.date
                        ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                        : 'border-slate-300 focus:border-sky-400 focus:ring-sky-400'
                    }`}
                  />
                </div>
                {errors.date && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.date}</span>
                  </p>
                )}
              </div>

              {/* Preferred Time Slot - Interactive Mobile Chips + Hidden/Synced Select */}
              <div>
                <label
                  htmlFor="time"
                  className="block text-xs sm:text-sm font-bold text-[#072444] mb-1.5"
                >
                  {t('appointment.timeLabel')}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                
                <div className="grid grid-cols-2 gap-1.5">
                  {quickTimeSlots.map((slot) => {
                    const isSelected = formData.time === slot.value;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleSelectSlot(slot.value)}
                        className={`p-2 rounded-xl text-[11px] sm:text-xs font-semibold text-left transition-all border min-h-[44px] flex flex-col justify-center ${
                          isSelected
                            ? 'bg-[#072444] text-white border-[#072444] shadow-sm'
                            : 'bg-slate-50 text-slate-700 hover:bg-sky-50 border-slate-200'
                        }`}
                      >
                        <span className="leading-tight">
                          {isBn ? slot.labelBn : slot.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <input type="hidden" name="time" value={formData.time} />
              </div>

            </div>

            {/* Symptoms or Notes */}
            <div>
              <label
                htmlFor="notes"
                className="block text-xs sm:text-sm font-bold text-[#072444] mb-1.5"
              >
                {t('appointment.notesLabel')}
              </label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                enterKeyHint="done"
                value={formData.notes}
                onChange={handleChange}
                placeholder={t('appointment.notesPlaceholder')}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-400 text-xs sm:text-sm text-slate-900"
              />
            </div>

            {/* Submit Action - Mobile Full Width */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#072444] via-[#0c3966] to-[#4A9BDA] hover:from-[#4A9BDA] hover:to-[#072444] active:scale-[0.98] rounded-2xl sm:rounded-full shadow-lg shadow-[#4A9BDA]/25 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A9BDA] min-h-[52px] disabled:opacity-75"
              >
                <MessageSquare className="w-5 h-5 text-cyan-200 shrink-0" />
                <span>
                  {isSubmitting
                    ? t('appointment.sending')
                    : t('appointment.submitBtn')}
                </span>
              </button>

              <a
                href={`tel:${clinicData.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#072444] p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors min-h-[46px]"
              >
                <PhoneCall className="w-4 h-4 text-sky-600 shrink-0" />
                <span>{t('appointment.callInstead')}</span>
              </a>
            </div>

            {/* Privacy Guarantee Note */}
            <p className="text-center text-[11px] text-slate-400 pt-2">
              {t('appointment.privacyNote')}
            </p>
          </form>
        </div>

      </div>

      {/* Success Modal */}
      {submittedWhatsAppUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072444]/80 backdrop-blur-sm p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3.5">
              <CheckCircle className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-[#072444] mb-2">
              {t('appointment.successModal.title')}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
              {t('appointment.successModal.desc')}
            </p>

            <div className="space-y-2.5">
              <a
                href={submittedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-md min-h-[48px]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{t('appointment.successModal.openWhatsappBtn')}</span>
              </a>

              <a
                href={`tel:${clinicData.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#072444]" />
                <span>{t('appointment.successModal.callInsteadBtn')}</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmittedWhatsAppUrl(null)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 min-h-[36px]"
              >
                {t('appointment.successModal.doneBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
