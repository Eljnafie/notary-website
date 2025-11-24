import { useI18n } from '../services/i18nContext';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-white font-bold">Moad El Jayidi Notaire</h3>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              {t.hero.subtitle}
            </p>
          </div>

          {/* Column 2: Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4">{t.nav.contact}</h4>
            <div className="flex items-start space-x-3 rtl:space-x-reverse">
              <MapPin className="h-5 w-5 text-gold-500 mt-1 shrink-0" />
              <span>{t.contact.address}</span>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <Phone className="h-5 w-5 text-gold-500 shrink-0" />
              <span dir="ltr">{t.contact.phone}</span>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <Mail className="h-5 w-5 text-gold-500 shrink-0" />
              <span>{t.contact.email}</span>
            </div>
          </div>

          {/* Column 3: Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4">{t.nav.bookAppointment}</h4>
            <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <Clock className="h-5 w-5 text-gold-500 mt-1 shrink-0" />
                <p className="text-slate-400">{t.contact.hours}</p>
            </div>
            <div className="pt-4">
                <span className="inline-block bg-slate-800 px-4 py-2 rounded text-xs text-gold-400 border border-slate-700">
                    License No. 32.09
                </span>
            </div>
          </div>

        </div>

        <div className="border-t border-navy-800 mt-12 pt-8 text-center text-xs text-slate-500">
          <p>{t.footer.rights}</p>
          <p className="mt-2">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;