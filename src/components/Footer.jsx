import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Phone, MapPin, Clock, Heart, Shield } from 'lucide-react';
import { clinicData } from '../data/clinic';
import { servicesData } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import Logo from './Logo';

export default function Footer() {
  const { t, isBn } = useLanguage();

  return (
    <footer className="bg-[#041628] text-slate-300 pt-16 pb-24 md:pb-12 border-t border-[#072444]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-sky-950">
          
          {/* Col 1: Brand Info (5 cols) */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-2xl">
              <Logo variant="footer" />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              {t('footer.about')}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={clinicData.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Page"
                className="w-10 h-10 rounded-xl bg-[#072444] hover:bg-sky-600 text-slate-300 hover:text-white flex items-center justify-center border border-sky-400/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`tel:${clinicData.phoneRaw}`}
                aria-label="Call clinic"
                className="w-10 h-10 rounded-xl bg-[#072444] hover:bg-sky-600 text-slate-300 hover:text-white flex items-center justify-center border border-sky-400/20 transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/#hero" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/#services" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/#calculator" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.calculator')}
                </Link>
              </li>
              <li>
                <Link to="/#why-us" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.whyUs')}
                </Link>
              </li>
              <li>
                <Link to="/#doctors" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.doctors')}
                </Link>
              </li>
              <li>
                <Link to="/#reviews" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.reviews')}
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="hover:text-[#8DD0F5] transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services (3 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t('footer.servicesTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {servicesData.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="hover:text-[#8DD0F5] transition-colors line-clamp-1"
                  >
                    {isBn ? s.titleBn : s.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t('footer.contactTitle')}
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span>{isBn ? clinicData.address.fullAddressBn : clinicData.address.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href={`tel:${clinicData.phoneRaw}`} className="hover:text-brand-400 font-semibold">
                  {clinicData.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p>Sat–Thu: 5:00 PM – 10:00 PM</p>
                  <p>Friday: 4:00 PM – 9:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {clinicData.name}. {t('footer.rights')}
          </p>

          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-brand-400 transition-colors">
              {t('footer.privacy')}
            </Link>
            <span className="text-slate-700">•</span>
            <Link to="/#appointment" className="hover:text-brand-400 transition-colors">
              {t('nav.bookAppointment')}
            </Link>
          </div>
        </div>

        {/* Medical disclaimer note */}
        <div className="mt-6 pt-4 border-t border-slate-900 text-[11px] text-slate-400 leading-relaxed text-center">
          {t('footer.disclaimer')}
        </div>

      </div>
    </footer>
  );
}
