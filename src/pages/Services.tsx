
import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { Building2, Briefcase, Users, Globe2, FileSignature, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const Services = () => {
  const { t } = useI18n();

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building': return <Building2 className="h-10 w-10 text-gold-600" />;
      case 'Briefcase': return <Briefcase className="h-10 w-10 text-gold-600" />;
      case 'Users': return <Users className="h-10 w-10 text-gold-600" />;
      case 'Globe': return <Globe2 className="h-10 w-10 text-gold-600" />;
      default: return <FileSignature className="h-10 w-10 text-gold-600" />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
       <SEO title={t.nav.services} description="Expert notary services in Rabat, Morocco." />

       {/* Header */}
       <div className="bg-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">{t.services.title}</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">{t.services.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.services.items.map((service) => (
            <Link to={`/services/${service.id}`} key={service.id} className="group">
                <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full transform hover:-translate-y-1">
                <div className="p-8 flex flex-col h-full">
                    <div className="mb-6 bg-navy-50 w-20 h-20 rounded-full flex items-center justify-center group-hover:bg-gold-600 transition-colors duration-300">
                        <div className="group-hover:text-white text-gold-600 transition-colors">
                            {getIcon(service.iconName)}
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">{service.title}</h2>
                    <p className="text-slate-600 leading-relaxed flex-grow">
                    {service.description}
                    </p>
                    <div className="mt-8 pt-6 border-t border-slate-100 flex items-center text-navy-900 font-bold group-hover:text-gold-600 transition-colors">
                        Learn more <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform rtl:mr-2 rtl:ml-0 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </div>
                </div>
                </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
