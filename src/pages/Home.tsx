
import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { ShieldCheck, Globe, Clock, Building2, Briefcase, Users, FileSignature, ArrowRight, Calendar, CheckCircle, MessageCircle, MapPin, Phone, Mail, Award, Star, Quote } from 'lucide-react';
import SEO from '../components/SEO';

const Home = () => {
  const { t, dir } = useI18n();

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building': return <Building2 className="h-8 w-8 text-gold-600" />;
      case 'Briefcase': return <Briefcase className="h-8 w-8 text-gold-600" />;
      case 'Users': return <Users className="h-8 w-8 text-gold-600" />;
      case 'Globe': return <Globe className="h-8 w-8 text-gold-600" />;
      default: return <FileSignature className="h-8 w-8 text-gold-600" />;
    }
  };

  return (
    <div className="animate-fade-in bg-white">
      <SEO title={t.nav.home} />

      {/* 1️⃣ Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Office" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-navy-900/80 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/60"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-md">
              {t.hero.title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-200 mb-10 font-light max-w-2xl mx-auto">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/appointment" 
                className="bg-gold-600 text-white px-8 py-4 rounded-md font-bold hover:bg-gold-700 transition shadow-lg text-center transform hover:-translate-y-1"
              >
                {t.hero.ctaPrimary}
              </Link>
              <a 
                href="https://wa.me/212707737373" 
                target="_blank" 
                rel="noreferrer"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-bold hover:bg-white hover:text-navy-900 transition text-center flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> {t.hero.ctaSecondary}
              </a>
            </div>
            
            {/* Quick Contact Icons Strip */}
            <div className="mt-12 flex justify-center gap-8 text-slate-300">
                <a href="https://wa.me/212707737373" className="hover:text-gold-500 transition"><MessageCircle className="w-6 h-6" /></a>
                <a href="mailto:etude.eljayidi@gmail.com" className="hover:text-gold-500 transition"><Mail className="w-6 h-6" /></a>
                <a href="tel:+212539998299" className="hover:text-gold-500 transition"><Phone className="w-6 h-6" /></a>
            </div>
        </div>
      </section>

      {/* 2️⃣ About / Introduction Section (Stats) */}
      <section className="py-20 bg-white relative -mt-10 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-navy-900 mb-4">{t.about.introTitle}</h2>
                    <div className="h-1 w-20 bg-gold-500 mb-6"></div>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        {t.about.bioText}
                    </p>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse text-navy-800 font-bold">
                        <Award className="text-gold-600 w-10 h-10" />
                        <span>Notaire à Tétouan</span>
                    </div>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-navy-50 p-6 rounded-lg text-center border border-navy-100">
                        <span className="block text-4xl font-bold text-gold-600 mb-2">15+</span>
                        <span className="text-sm text-navy-900 font-bold">{t.home.stats.yearsLabel}</span>
                    </div>
                    <div className="bg-navy-50 p-6 rounded-lg text-center border border-navy-100">
                        <span className="block text-4xl font-bold text-gold-600 mb-2">2000+</span>
                        <span className="text-sm text-navy-900 font-bold">{t.home.stats.contractsLabel}</span>
                    </div>
                    <div className="col-span-2 bg-navy-900 p-6 rounded-lg text-center text-white">
                         <span className="block text-4xl font-bold text-gold-500 mb-2">500+</span>
                         <span className="text-sm text-slate-200 font-bold">{t.home.stats.clientsLabel}</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 3️⃣ Services Overview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-navy-900 mb-4">{t.services.title}</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">{t.services.subtitle}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {t.services.items.map((service) => (
                    <div key={service.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                        <div className="mb-6 bg-navy-50 w-16 h-16 rounded-full flex items-center justify-center">
                            {getIcon(service.iconName)}
                        </div>
                        <h3 className="text-lg font-bold text-navy-900 mb-3">{service.title}</h3>
                        <p className="text-sm text-slate-500 mb-6 line-clamp-3">
                            {service.description}
                        </p>
                        <Link 
                            to={`/services/${service.id}`}
                            className="mt-auto text-gold-600 font-bold text-sm hover:text-navy-900 transition inline-flex items-center"
                        >
                            {t.blog.readMore} <ArrowRight className="w-4 h-4 ml-1 rtl:mr-1 rtl:ml-0 rtl:rotate-180" />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 🆕 Review Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-white mb-4">{t.home.reviews.title}</h2>
                <p className="text-slate-300 max-w-2xl mx-auto">{t.home.reviews.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {t.home.reviews.items.map((review) => (
                    <div key={review.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-gold-500/50 transition duration-300">
                        <div className="mb-6 text-gold-500">
                            <Quote className="w-10 h-10 opacity-50" />
                        </div>
                        <p className="text-slate-200 mb-6 italic leading-relaxed">
                            "{review.text}"
                        </p>
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-bold text-white text-lg">{review.name}</h4>
                                <span className="text-xs text-gold-400 uppercase tracking-wider">{review.role}</span>
                            </div>
                            <div className="flex text-gold-500">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 4️⃣ Featured Blog / Legal Tips */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-navy-900 mb-4">{t.home.blogPreview.title}</h2>
                    <p className="text-slate-600">{t.home.blogPreview.subtitle}</p>
                </div>
                <Link to="/blog" className="hidden md:flex items-center text-gold-600 font-bold hover:text-navy-900 transition">
                    {t.home.blogPreview.viewAll} <ArrowRight className="w-5 h-5 ml-2 rtl:mr-2 rtl:ml-0 rtl:rotate-180" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {t.blog.posts.slice(0, 3).map((post) => (
                    <Link to={`/blog/${post.slug}`} key={post.id} className="group">
                        <div className="bg-white rounded-lg overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition">
                            <div className="h-48 overflow-hidden">
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500" />
                            </div>
                            <div className="p-6">
                                <span className="text-xs font-bold text-gold-600 uppercase tracking-wider mb-2 block">{post.category}</span>
                                <h3 className="font-bold text-navy-900 text-lg mb-2 line-clamp-2 group-hover:text-gold-600 transition">{post.title}</h3>
                                <div className="flex items-center text-slate-400 text-xs mt-4">
                                    <Calendar className="w-3 h-3 mr-1 rtl:ml-1" /> {post.date}
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
                <Link to="/blog" className="inline-flex items-center text-gold-600 font-bold hover:text-navy-900 transition">
                    {t.home.blogPreview.viewAll} <ArrowRight className="w-5 h-5 ml-2 rtl:mr-2 rtl:ml-0 rtl:rotate-180" />
                </Link>
            </div>
        </div>
      </section>

      {/* 5️⃣ Appointment / Booking Section */}
      <section className="py-20 bg-slate-50 text-navy-900 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">{t.home.bookingSection.title}</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                {t.home.bookingSection.subtitle}
            </p>
            
            {/* Quick Actions */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg inline-block w-full max-w-3xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link 
                        to="/appointment" 
                        className="flex flex-col items-center justify-center p-6 bg-gold-600 hover:bg-gold-700 rounded-xl transition group text-white"
                    >
                        <Calendar className="w-8 h-8 mb-3 text-white" />
                        <span className="font-bold text-lg">{t.home.bookingSection.ctaBook}</span>
                        <span className="text-sm text-gold-100 mt-1 opacity-80 group-hover:opacity-100">Schedule Online</span>
                    </Link>
                    
                    <a 
                        href="https://wa.me/212707737373" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex flex-col items-center justify-center p-6 bg-green-600 hover:bg-green-700 rounded-xl transition group text-white"
                    >
                        <MessageCircle className="w-8 h-8 mb-3 text-white" />
                        <span className="font-bold text-lg">{t.home.bookingSection.ctaWhatsapp}</span>
                        <span className="text-sm text-green-100 mt-1 opacity-80 group-hover:opacity-100">Quick Response</span>
                    </a>
                </div>
                <div className="mt-6 flex items-center justify-center text-sm text-slate-400">
                    <Clock className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Response time: usually within 2 hours
                </div>
            </div>
        </div>
      </section>

      {/* 6️⃣ Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                 <h2 className="text-3xl font-serif font-bold text-navy-900 mb-4">{t.home.contactSection.title}</h2>
                 <p className="text-slate-600">{t.home.contactSection.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Info Cards */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-slate-50 p-6 rounded-lg shadow-sm flex items-start">
                        <MapPin className="w-6 h-6 text-gold-600 mt-1 mr-4 rtl:ml-4 rtl:mr-0 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-navy-900 mb-1">Address</h3>
                            <p className="text-slate-600 text-sm">{t.contact.address}</p>
                        </div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-lg shadow-sm flex items-start">
                        <Phone className="w-6 h-6 text-gold-600 mt-1 mr-4 rtl:ml-4 rtl:mr-0 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-navy-900 mb-1">Phone</h3>
                            <p className="text-slate-600 text-sm" dir="ltr">{t.contact.phone}</p>
                        </div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-lg shadow-sm flex items-start">
                        <Mail className="w-6 h-6 text-gold-600 mt-1 mr-4 rtl:ml-4 rtl:mr-0 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-navy-900 mb-1">Email</h3>
                            <p className="text-slate-600 text-sm">{t.contact.email}</p>
                        </div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-lg shadow-sm flex items-start">
                        <Clock className="w-6 h-6 text-gold-600 mt-1 mr-4 rtl:ml-4 rtl:mr-0 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-navy-900 mb-1">Hours</h3>
                            <p className="text-slate-600 text-sm">{t.contact.hours}</p>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div className="lg:col-span-2 h-full min-h-[400px] bg-slate-200 rounded-xl overflow-hidden shadow-md relative">
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                        <p className="text-slate-500 font-medium flex items-center">
                            <MapPin className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> Google Maps Embed (Tetouan Wilaya)
                        </p>
                    </div>
                    {/* Real Iframe for Tetouan Wilaya Center */}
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
      </section>
    </div>
  );
};

export default Home;
