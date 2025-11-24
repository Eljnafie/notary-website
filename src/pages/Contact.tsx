
import React, { useState } from 'react';
import { useI18n } from '../services/i18nContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';

const Contact = () => {
  const { t } = useI18n();
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate API call
    setTimeout(() => {
        setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen">
       <SEO title={t.nav.contact} description={t.contact.hero.subtitle} />

       {/* Hero Section */}
       <div className="relative bg-navy-900 h-[400px] flex items-center">
         <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
             alt="Contact Us" 
             className="w-full h-full object-cover opacity-20"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.contact.hero.title}</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">{t.contact.hero.subtitle}</p>
         </div>
       </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
                 <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">{t.contact.infoTitle}</h2>
                 <div className="h-1 w-20 bg-gold-600 mb-8"></div>
            </div>
            
            <div className="grid gap-8">
                <div className="flex items-start group">
                    <div className="bg-navy-50 p-4 rounded-xl group-hover:bg-navy-900 transition-colors duration-300">
                        <MapPin className="h-6 w-6 text-gold-600" />
                    </div>
                    <div className="ml-6 rtl:ml-0 rtl:mr-6">
                        <h3 className="font-bold text-navy-900 text-lg mb-1">{t.contact.form.address}</h3>
                        <p className="text-slate-600 leading-relaxed">{t.contact.address}</p>
                    </div>
                </div>

                <div className="flex items-start group">
                    <div className="bg-navy-50 p-4 rounded-xl group-hover:bg-navy-900 transition-colors duration-300">
                        <Phone className="h-6 w-6 text-gold-600" />
                    </div>
                    <div className="ml-6 rtl:ml-0 rtl:mr-6">
                        <h3 className="font-bold text-navy-900 text-lg mb-1">{t.contact.form.phone}</h3>
                        <p className="text-slate-600 font-medium" dir="ltr">{t.contact.phone}</p>
                    </div>
                </div>

                <div className="flex items-start group">
                    <div className="bg-navy-50 p-4 rounded-xl group-hover:bg-navy-900 transition-colors duration-300">
                        <Mail className="h-6 w-6 text-gold-600" />
                    </div>
                    <div className="ml-6 rtl:ml-0 rtl:mr-6">
                        <h3 className="font-bold text-navy-900 text-lg mb-1">{t.contact.form.email}</h3>
                        <p className="text-slate-600">{t.contact.email}</p>
                    </div>
                </div>

                <div className="flex items-start group">
                    <div className="bg-navy-50 p-4 rounded-xl group-hover:bg-navy-900 transition-colors duration-300">
                        <Clock className="h-6 w-6 text-gold-600" />
                    </div>
                    <div className="ml-6 rtl:ml-0 rtl:mr-6">
                        <h3 className="font-bold text-navy-900 text-lg mb-1">Working Hours</h3>
                        <p className="text-slate-600">{t.contact.hours}</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100 relative top-[-100px] lg:top-0">
            <h2 className="text-2xl font-bold text-navy-900 mb-8">{t.contact.form.title}</h2>
            
            {formStatus === 'success' ? (
                <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-8 rounded-xl text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <strong className="text-xl font-bold block mb-2">Message Sent!</strong>
                    <span className="block text-slate-600"> Thank you for contacting us. We will get back to you shortly.</span>
                    <button onClick={() => setFormStatus('idle')} className="mt-6 text-gold-600 font-bold underline">Send another</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-navy-800 mb-2">{t.contact.form.name}</label>
                            <input type="text" required className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-navy-800 mb-2">{t.contact.form.phone}</label>
                            <input type="tel" required className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-navy-800 mb-2">{t.contact.form.email}</label>
                        <input type="email" required className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-navy-800 mb-2">{t.contact.form.subject}</label>
                        <input type="text" required className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-navy-800 mb-2">{t.contact.form.message}</label>
                        <textarea rows={5} required className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition resize-none"></textarea>
                    </div>
                    <button 
                        type="submit" 
                        disabled={formStatus === 'sending'}
                        className="w-full bg-navy-900 text-white px-6 py-4 rounded-lg font-bold hover:bg-gold-600 transition duration-300 flex justify-center items-center shadow-lg"
                    >
                        {formStatus === 'sending' ? 'Sending...' : (
                            <>
                                {t.contact.form.submit} <Send className="ml-2 h-4 w-4 rtl:mr-2 rtl:ml-0" />
                            </>
                        )}
                    </button>
                </form>
            )}
          </div>

        </div>
        
        {/* Map Section */}
        <div className="mt-20 h-96 w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 relative">
             <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                <p className="text-slate-500 flex items-center font-bold">
                    <MapPin className="w-5 h-5 mr-2" /> Google Maps Embed (Tetouan Wilaya Center)
                </p>
             </div>
             <iframe 
                title="Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3243.5!2d-5.3625!3d35.5725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDM0JzIxLjAiTiA1wrAyMSc0NS4wIlc!5e0!3m2!1sen!2sma!4v1620000000000!5m2!1sen!2sma" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition duration-700"
            ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
