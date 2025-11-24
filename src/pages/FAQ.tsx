
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import SEO from '../components/SEO';

const FAQ = () => {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Flatten all FAQ items from categories for display
  const allFaqItems = t.faq.categories.flatMap(cat => cat.items);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <SEO title={t.nav.faq} description={t.faq.hero.subtitle} />

      {/* Hero Section */}
      <div className="relative bg-navy-900 h-[350px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="FAQ" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-16 h-16 bg-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.faq.hero.title}</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">{t.faq.hero.subtitle}</p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-2 border border-slate-100">
            <div className="space-y-2">
            {allFaqItems.map((item, index) => (
                <div key={index} className={`rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-navy-50 shadow-inner' : 'bg-white'}`}>
                <button
                    onClick={() => toggle(index)}
                    className="w-full px-8 py-6 flex justify-between items-center text-left rtl:text-right focus:outline-none hover:bg-slate-50 transition"
                >
                    <span className={`font-bold text-lg ${openIndex === index ? 'text-gold-600' : 'text-navy-900'}`}>{item.question}</span>
                    {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-gold-600 flex-shrink-0" />
                    ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />
                    )}
                </button>
                {openIndex === index && (
                    <div className="px-8 pb-8 pt-0 text-slate-600 animate-fade-in leading-relaxed">
                    {item.answer}
                    </div>
                )}
                </div>
            ))}
            </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
            <h3 className="text-xl font-bold text-navy-900 mb-2">{t.faq.cta.text}</h3>
            <Link to="/contact" className="inline-block mt-4 text-gold-600 font-bold hover:text-navy-900 transition underline decoration-2 underline-offset-4">
                {t.faq.cta.button}
            </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
