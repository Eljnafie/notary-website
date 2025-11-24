
import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import SEO from '../components/SEO';
import { ShieldCheck, Award, Briefcase, Users, Building2, Globe, ArrowRight, Phone, MessageCircle, Mail } from 'lucide-react';

const About = () => {
  const { t, dir } = useI18n();

  return (
    <div className="bg-white">
      <SEO title={t.nav.about} description={t.about.heroSubtitle} />

      {/* 1️⃣ Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Law Library Office" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy-900/80 bg-gradient-to-t from-navy-900/90 to-navy-900/60"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-wide">{t.about.heroTitle}</h1>
          <p className="text-lg md:text-xl text-slate-200 font-light max-w-2xl mx-auto">{t.about.heroSubtitle}</p>
        </div>
      </section>

      {/* 2️⃣ Introduction / Office Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-serif font-bold text-navy-900">{t.about.introTitle}</h2>
                    <div className="h-1 w-20 bg-gold-600"></div>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        {t.about.introText}
                    </p>
                    <div className="grid grid-cols-3 gap-4 pt-6 text-center">
                         <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-3xl font-bold text-gold-600 mb-1">15+</span>
                            <span className="text-xs text-navy-900 font-bold uppercase">{t.about.stats.years}</span>
                         </div>
                         <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-3xl font-bold text-gold-600 mb-1">2k+</span>
                            <span className="text-xs text-navy-900 font-bold uppercase">{t.about.stats.contracts}</span>
                         </div>
                         <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <span className="block text-3xl font-bold text-gold-600 mb-1">500+</span>
                            <span className="text-xs text-navy-900 font-bold uppercase">{t.about.stats.clients}</span>
                         </div>
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute -inset-4 bg-navy-50 rounded-xl transform rotate-3"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                        alt="Office Meeting" 
                        className="relative rounded-lg shadow-xl w-full h-auto border-4 border-white"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* 3️⃣ The Notary Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
                <div className="lg:w-1/3 relative h-[400px] lg:h-auto">
                    <img 
                        src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                        alt="Maître Al-Adl" 
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-navy-900/20"></div>
                </div>
                <div className="lg:w-2/3 p-10 lg:p-14 space-y-8">
                    <div>
                        <span className="text-gold-600 font-bold tracking-wider uppercase text-sm mb-2 block">{t.about.bioTitle}</span>
                        <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">{t.about.bioName}</h2>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            {t.about.bioText}
                        </p>
                        
                        <div className="flex items-start space-x-4 rtl:space-x-reverse bg-navy-50 p-6 rounded-lg border border-navy-100 mb-8">
                            <Award className="w-8 h-8 text-gold-600 flex-shrink-0" />
                            <div>
                                <h4 className="font-bold text-navy-900 mb-1">{t.about.credentialsTitle}</h4>
                                <p className="text-sm text-slate-600">{t.about.credentialsText}</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-navy-900 mb-4">{t.about.valuesTitle}</h4>
                            <div className="flex flex-wrap gap-3">
                                {t.about.values.map((val, idx) => (
                                    <span key={idx} className="flex items-center bg-white px-4 py-2 rounded-full border border-slate-200 text-sm font-medium text-navy-800 shadow-sm">
                                        <ShieldCheck className="w-4 h-4 text-gold-600 mr-2 rtl:ml-2 rtl:mr-0" />
                                        {val}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 4️⃣ Services Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-navy-900 mb-12">{t.about.servicesTitle}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition group bg-slate-50/50">
                    <Building2 className="w-10 h-10 text-gold-600 mx-auto mb-4 group-hover:scale-110 transition" />
                    <h3 className="font-bold text-navy-900 text-lg mb-2">{t.services.items[0].title}</h3>
                </div>
                <div className="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition group bg-slate-50/50">
                    <Users className="w-10 h-10 text-gold-600 mx-auto mb-4 group-hover:scale-110 transition" />
                    <h3 className="font-bold text-navy-900 text-lg mb-2">{t.services.items[2].title}</h3>
                </div>
                <div className="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition group bg-slate-50/50">
                    <Briefcase className="w-10 h-10 text-gold-600 mx-auto mb-4 group-hover:scale-110 transition" />
                    <h3 className="font-bold text-navy-900 text-lg mb-2">{t.services.items[1].title}</h3>
                </div>
                <div className="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition group bg-slate-50/50">
                    <Globe className="w-10 h-10 text-gold-600 mx-auto mb-4 group-hover:scale-110 transition" />
                    <h3 className="font-bold text-navy-900 text-lg mb-2">{t.services.items[3].title}</h3>
                </div>
            </div>
        </div>
      </section>

      {/* 5️⃣ Call-to-Action Section */}
      <section className="py-20 bg-navy-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">{t.about.ctaTitle}</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <Link 
                    to="/appointment"
                    className="inline-flex items-center justify-center bg-gold-600 text-white px-8 py-4 rounded-md font-bold hover:bg-gold-700 transition shadow-lg transform hover:-translate-y-1"
                >
                    {t.about.ctaButton} <ArrowRight className="ml-2 w-5 h-5 rtl:mr-2 rtl:ml-0 rtl:rotate-180" />
                </Link>
                <a 
                    href="https://wa.me/212537000000"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-bold hover:bg-white hover:text-navy-900 transition"
                >
                    <MessageCircle className="mr-2 w-5 h-5 rtl:ml-2 rtl:mr-0" /> WhatsApp
                </a>
            </div>
        </div>
      </section>

      {/* 6️⃣ Contact / Footer Shortcut */}
      <section className="bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-wrap justify-center md:justify-start gap-8">
                    <div className="flex items-center text-navy-800 font-medium">
                        <Phone className="w-5 h-5 text-gold-600 mr-2 rtl:ml-2 rtl:mr-0" /> <span dir="ltr">{t.contact.phone}</span>
                    </div>
                    <div className="flex items-center text-navy-800 font-medium">
                        <Mail className="w-5 h-5 text-gold-600 mr-2 rtl:ml-2 rtl:mr-0" /> {t.contact.email}
                    </div>
                </div>
                 <Link to="/contact" className="text-sm font-bold text-gold-600 hover:text-navy-900 flex items-center">
                    Full Contact Details <ArrowRight className="w-4 h-4 ml-1 rtl:mr-1 rtl:ml-0 rtl:rotate-180" />
                 </Link>
            </div>
        </div>
      </section>

    </div>
  );
};

export default About;
