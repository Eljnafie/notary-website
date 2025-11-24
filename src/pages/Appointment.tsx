import React from 'react';
import { useI18n } from '../services/i18nContext';
import BookingWizard from '../components/BookingWizard';

const Appointment = () => {
  const { t } = useI18n();

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">{t.booking.title}</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">{t.booking.subtitle}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10 relative z-10">
        <BookingWizard />
      </div>

      {/* Additional Info Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-sm">
                <h3 className="font-bold text-navy-900 mb-2">Need Help?</h3>
                <p className="text-slate-600 text-sm">Call us at {t.contact.phone} for immediate assistance.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
                <h3 className="font-bold text-navy-900 mb-2">Rescheduling</h3>
                <p className="text-slate-600 text-sm">Please contact us 24 hours in advance to change your appointment.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
                <h3 className="font-bold text-navy-900 mb-2">Documents</h3>
                <p className="text-slate-600 text-sm">Don't forget to check the required documents page before you visit.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;