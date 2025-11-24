
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { CheckCircle, ArrowRight, Building2, Briefcase, Users, Globe2, FileSignature, Phone } from 'lucide-react';
import SEO from '../components/SEO';

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useI18n();

  const service = t.services.items.find(s => s.id === id);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building': return <Building2 className="h-12 w-12 text-white" />;
      case 'Briefcase': return <Briefcase className="h-12 w-12 text-white" />;
      case 'Users': return <Users className="h-12 w-12 text-white" />;
      case 'Globe': return <Globe2 className="h-12 w-12 text-white" />;
      default: return <FileSignature className="h-12 w-12 text-white" />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO 
        title={service.title} 
        description={service.description} 
      />
      
      {/* Hero */}
      <div className="bg-navy-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
             <div className="bg-gold-600 p-4 rounded-xl shadow-lg transform rotate-3">
                {getIcon(service.iconName)}
             </div>
             <div className="flex-1 text-center md:text-left rtl:md:text-right">
                <div className="text-gold-400 font-bold uppercase tracking-wider text-sm mb-2">{t.nav.services}</div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{service.title}</h1>
                <p className="text-xl text-slate-300 max-w-2xl">{service.description}</p>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-bold text-navy-900 mb-6">Overview</h2>
                    <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                        <p>{service.fullContent || service.description}</p>
                    </div>

                    {service.features && (
                        <div className="mt-10">
                            <h3 className="text-xl font-bold text-navy-900 mb-6">Key Services</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {service.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center bg-slate-50 p-4 rounded-lg border border-slate-100">
                                        <CheckCircle className="w-5 h-5 text-gold-600 mr-3 rtl:ml-3 rtl:mr-0 flex-shrink-0" />
                                        <span className="font-medium text-navy-800">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-12 bg-navy-50 p-8 rounded-xl border border-navy-100">
                        <h3 className="text-xl font-bold text-navy-900 mb-4">Ready to proceed?</h3>
                        <p className="text-slate-600 mb-6">Book an appointment online or check the required documents for this service.</p>
                        <div className="flex flex-wrap gap-4">
                             <Link to="/appointment" className="bg-gold-600 text-white px-6 py-3 rounded-md font-bold hover:bg-gold-700 transition shadow-md">
                                {t.nav.bookAppointment}
                             </Link>
                             <Link to="/documents" className="bg-white text-navy-900 border border-slate-200 px-6 py-3 rounded-md font-bold hover:border-navy-900 transition">
                                {t.nav.documents}
                             </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
                
                {/* Other Services */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-navy-900 mb-4 text-lg">Other Services</h3>
                    <div className="space-y-2">
                        {t.services.items.filter(s => s.id !== id).map(s => (
                            <Link 
                                key={s.id} 
                                to={`/services/${s.id}`}
                                className="block p-3 rounded-lg hover:bg-slate-50 transition group flex items-center justify-between"
                            >
                                <span className="text-slate-600 group-hover:text-navy-900 font-medium">{s.title}</span>
                                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-600 rtl:rotate-180" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Quick Contact */}
                <div className="bg-navy-900 text-white p-6 rounded-xl shadow-lg">
                    <div className="flex items-center mb-4">
                        <Phone className="w-6 h-6 text-gold-500 mr-3 rtl:ml-3 rtl:mr-0" />
                        <h3 className="font-bold text-lg">Need Assistance?</h3>
                    </div>
                    <p className="text-slate-300 text-sm mb-6">
                        Our experts are available to answer your questions about {service.title.toLowerCase()}.
                    </p>
                    <a href="tel:+212537000000" className="block w-full bg-white/10 hover:bg-white/20 text-center py-3 rounded border border-white/20 transition">
                        Call Us Now
                    </a>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
