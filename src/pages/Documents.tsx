
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { FileText, CheckCircle2, ChevronDown, ChevronUp, Building2, Briefcase, Users, Globe, FileSignature, MessageCircle, ArrowRight, Info } from 'lucide-react';
import SEO from '../components/SEO';

const Documents = () => {
  const { t } = useI18n();
  const [openSection, setOpenSection] = useState<string | null>('real-estate');

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building': return <Building2 className="h-6 w-6" />;
      case 'Briefcase': return <Briefcase className="h-6 w-6" />;
      case 'Users': return <Users className="h-6 w-6" />;
      case 'Globe': return <Globe className="h-6 w-6" />;
      case 'FileSignature': return <FileSignature className="h-6 w-6" />;
      default: return <FileText className="h-6 w-6" />;
    }
  };

  return (
    <div className="bg-white min-h-screen">
       <SEO title={t.nav.documents} description={t.documents.hero.subtitle} />

       {/* 1️⃣ Hero / Header Section */}
       <div className="relative bg-navy-900 h-[400px] flex items-center">
         <div className="absolute inset-0 z-0">
             <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
                alt="Legal Documents" 
                className="w-full h-full object-cover opacity-20"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 animate-fade-in-up">{t.documents.hero.title}</h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 animate-fade-in-up delay-100">{t.documents.hero.subtitle}</p>
            <Link 
                to="/appointment"
                className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-bold py-3 px-8 rounded-md transition transform hover:-translate-y-1 shadow-lg animate-fade-in-up delay-200"
            >
                {t.documents.hero.cta}
            </Link>
         </div>
       </div>

      {/* 2️⃣ Introduction Section */}
      <div className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="text-xl text-slate-700 leading-relaxed font-light">
                {t.documents.intro}
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* 3️⃣ Documents by Service (Accordion) */}
            <div className="lg:col-span-2 space-y-6">
                {t.documents.items.map((doc) => (
                    <div key={doc.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-md">
                        <button 
                            onClick={() => toggleSection(doc.id)}
                            className={`w-full px-6 py-5 flex items-center justify-between text-left rtl:text-right focus:outline-none transition ${openSection === doc.id ? 'bg-navy-50' : 'bg-white hover:bg-slate-50'}`}
                        >
                            <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                <div className={`p-2 rounded-full ${openSection === doc.id ? 'bg-gold-600 text-white' : 'bg-slate-100 text-navy-900'}`}>
                                    {getIcon(doc.iconName)}
                                </div>
                                <h3 className={`text-xl font-bold ${openSection === doc.id ? 'text-navy-900' : 'text-slate-700'}`}>
                                    {doc.title}
                                </h3>
                            </div>
                            {openSection === doc.id ? (
                                <ChevronUp className="h-6 w-6 text-gold-600" />
                            ) : (
                                <ChevronDown className="h-6 w-6 text-slate-400" />
                            )}
                        </button>
                        
                        {openSection === doc.id && (
                            <div className="px-6 pb-8 pt-2 animate-fade-in bg-white border-t border-slate-100">
                                <ul className="space-y-4 mt-4 ml-2 rtl:mr-2 rtl:ml-0">
                                    {doc.list.map((item, idx) => (
                                        <li key={idx} className="flex items-start group">
                                            <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 ml-0 rtl:ml-3 rtl:mr-0 shrink-0 mt-0.5 group-hover:text-green-600 transition" />
                                            <span className="text-slate-700 text-base group-hover:text-navy-900 transition">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-8 pt-4 border-t border-slate-100">
                                    <Link to="/appointment" className="text-sm font-bold text-gold-600 hover:text-navy-900 flex items-center">
                                        Book appointment for {doc.title} <ArrowRight className="w-4 h-4 ml-1 rtl:mr-1 rtl:ml-0 rtl:rotate-180" />
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Sidebar: 4️⃣ Tips Section & Quick Contact */}
            <div className="lg:col-span-1 space-y-8">
                
                {/* Tips Card */}
                <div className="bg-amber-50 rounded-xl p-8 border border-amber-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Info className="w-32 h-32 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-6 flex items-center relative z-10">
                        <Info className="w-5 h-5 mr-2 text-amber-600 rtl:ml-2 rtl:mr-0" /> {t.documents.tips.title}
                    </h3>
                    <ul className="space-y-4 relative z-10">
                        {t.documents.tips.list.map((tip, idx) => (
                            <li key={idx} className="flex items-start text-sm text-navy-800">
                                <span className="bg-amber-200 rounded-full w-2 h-2 mt-1.5 mr-3 rtl:ml-3 rtl:mr-0 flex-shrink-0"></span>
                                {tip}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Quick Help */}
                <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-navy-900 mb-4">Still unsure?</h3>
                    <p className="text-slate-600 text-sm mb-6">
                        If you have a complex case or don't see your specific situation listed, please contact us directly.
                    </p>
                    <a 
                        href="https://wa.me/212537000000" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-md transition shadow-md"
                    >
                        <MessageCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> WhatsApp Us
                    </a>
                </div>
            </div>
        </div>
      </div>

      {/* 5️⃣ Call-to-Action Section */}
      <div className="bg-navy-900 py-20 text-center relative overflow-hidden">
         {/* Decorative elements */}
         <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-600/10 rounded-full translate-x-1/3 translate-y-1/3"></div>

         <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8">{t.documents.cta.title}</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link 
                    to="/appointment"
                    className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-bold py-4 px-10 rounded-md transition transform hover:-translate-y-1 shadow-lg"
                >
                    {t.documents.cta.button}
                </Link>
                <a 
                    href="https://wa.me/212537000000" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white font-bold py-4 px-10 rounded-md hover:bg-white hover:text-navy-900 transition"
                >
                    <MessageCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> {t.documents.cta.whatsapp}
                </a>
            </div>
         </div>
      </div>

    </div>
  );
};

export default Documents;
