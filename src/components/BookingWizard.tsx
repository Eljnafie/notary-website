import React, { useState } from 'react';
import { useI18n } from '../services/i18nContext';
import { Calendar, Clock, CheckCircle, ChevronRight, ChevronLeft, User } from 'lucide-react';

type BookingStep = 1 | 2 | 3 | 4;

const BookingWizard = () => {
  const { t, language } = useI18n();
  const [currentStep, setCurrentStep] = useState<BookingStep>(1);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  // Mock available dates (next 5 days)
  const getNextDays = () => {
    const dates = [];
    for (let i = 1; i <= 5; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      // Skip weekends (0 is Sunday, 6 is Saturday)
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        dates.push(d);
      }
    }
    return dates;
  };

  const availableDates = getNextDays();
  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep((prev) => (prev + 1) as BookingStep);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((prev) => (prev - 1) as BookingStep);
  };

  const handleServiceSelect = (id: string) => {
    setSelectedService(id);
    handleNext();
  };

  const handleDateSelect = (dateStr: string) => {
    setSelectedDate(dateStr);
  };
  
  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const confirmDateSelection = () => {
      if(selectedDate && selectedTime) handleNext();
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setTimeout(() => {
        handleNext(); // Go to confirmation
    }, 1000);
  };

  // Format date nicely based on locale
  const formatDate = (date: Date) => {
    return date.toLocaleDateString(language === 'ar' ? 'ar-MA' : language, { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-100 min-h-[500px] flex flex-col">
      {/* Progress Bar */}
      <div className="bg-navy-900 p-6 text-white">
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex flex-col items-center relative z-10">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
                  currentStep >= step 
                    ? 'bg-gold-500 border-gold-500 text-white' 
                    : 'bg-navy-800 border-navy-600 text-slate-400'
                }`}
              >
                {step === 4 && currentStep === 4 ? <CheckCircle className="h-6 w-6" /> : step}
              </div>
              <span className={`text-xs mt-2 ${currentStep >= step ? 'text-gold-400' : 'text-slate-500'}`}>
                {step === 1 ? t.booking.steps.service : step === 2 ? t.booking.steps.datetime : t.booking.steps.details}
              </span>
            </div>
          ))}
          {/* Connecting Line (Simulated) */}
          <div className="absolute top-[4.5rem] left-0 w-full h-0.5 bg-navy-800 -z-0 hidden md:block"></div> 
        </div>
      </div>

      <div className="flex-grow p-6 md:p-8">
        {/* Step 1: Services */}
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-navy-900 mb-6 text-center">{t.booking.labels.selectService}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.services.items.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleServiceSelect(service.title)}
                  className={`p-4 rounded-lg border-2 text-left rtl:text-right transition-all hover:border-gold-500 hover:shadow-md ${
                    selectedService === service.title ? 'border-gold-600 bg-gold-50' : 'border-slate-200'
                  }`}
                >
                  <h3 className="font-bold text-navy-900">{service.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">{service.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {currentStep === 2 && (
          <div className="animate-fade-in">
             <h2 className="text-2xl font-bold text-navy-900 mb-6 text-center">{t.booking.labels.selectDate}</h2>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Dates */}
                <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center">
                        <Calendar className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Date
                    </h3>
                    <div className="space-y-2">
                        {availableDates.map((date) => {
                            const dateStr = date.toISOString();
                            return (
                                <button
                                    key={dateStr}
                                    onClick={() => handleDateSelect(dateStr)}
                                    className={`w-full p-3 rounded-md border flex justify-between items-center transition ${
                                        selectedDate === dateStr 
                                        ? 'bg-navy-900 text-white border-navy-900' 
                                        : 'bg-white border-slate-200 hover:border-gold-500 text-slate-700'
                                    }`}
                                >
                                    <span>{formatDate(date)}</span>
                                    {selectedDate === dateStr && <CheckCircle className="w-4 h-4 text-gold-500" />}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Times */}
                <div className={`${!selectedDate ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center">
                        <Clock className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> Time
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map((time) => (
                            <button
                                key={time}
                                onClick={() => handleTimeSelect(time)}
                                className={`p-2 rounded border text-center transition ${
                                    selectedTime === time
                                    ? 'bg-gold-500 text-white border-gold-500'
                                    : 'bg-white border-slate-200 hover:border-navy-900 text-slate-700'
                                }`}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>
             </div>

             <div className="mt-8 flex justify-between">
                <button onClick={handleBack} className="px-6 py-2 text-slate-500 hover:text-navy-900 font-medium">
                    {t.booking.labels.backBtn}
                </button>
                <button 
                    onClick={confirmDateSelection} 
                    disabled={!selectedDate || !selectedTime}
                    className="bg-navy-900 text-white px-8 py-2 rounded shadow hover:bg-navy-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                    {t.booking.labels.nextBtn}
                </button>
             </div>
          </div>
        )}

        {/* Step 3: User Details */}
        {currentStep === 3 && (
          <div className="animate-fade-in max-w-2xl mx-auto">
             <h2 className="text-2xl font-bold text-navy-900 mb-6 text-center">{t.booking.labels.yourInfo}</h2>
             
             <div className="bg-slate-50 p-6 rounded-lg mb-6 border border-slate-200">
                <p className="text-sm text-slate-500 mb-1">Summary:</p>
                <p className="text-navy-900 font-bold">{selectedService}</p>
                <p className="text-navy-900">
                    {selectedDate && formatDate(new Date(selectedDate))} @ {selectedTime}
                </p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">{t.contact.form.name}</label>
                        <input 
                            name="name" 
                            type="text" 
                            required 
                            value={formData.name}
                            onChange={handleFormChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-gold-500 focus:border-gold-500" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">{t.contact.form.phone}</label>
                        <input 
                            name="phone" 
                            type="tel" 
                            required 
                            value={formData.phone}
                            onChange={handleFormChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-gold-500 focus:border-gold-500" 
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{t.contact.form.email}</label>
                    <input 
                        name="email" 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={handleFormChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-gold-500 focus:border-gold-500" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{t.contact.form.message} (Optional)</label>
                    <textarea 
                        name="notes" 
                        rows={3} 
                        value={formData.notes}
                        onChange={handleFormChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-gold-500 focus:border-gold-500" 
                    ></textarea>
                </div>

                <div className="mt-8 flex justify-between pt-4">
                    <button type="button" onClick={handleBack} className="px-6 py-2 text-slate-500 hover:text-navy-900 font-medium">
                        {t.booking.labels.backBtn}
                    </button>
                    <button 
                        type="submit"
                        className="bg-gold-600 text-white px-8 py-3 rounded shadow hover:bg-gold-700 font-bold transition flex items-center"
                    >
                        {t.booking.labels.confirmBtn} <ChevronRight className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
                    </button>
                </div>
             </form>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {currentStep === 4 && (
          <div className="animate-fade-in text-center py-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-navy-900 mb-4">{t.booking.labels.successMessage}</h2>
            <p className="text-slate-600 max-w-md mx-auto mb-8">
                {t.booking.labels.successSub}
            </p>
            
            <div className="bg-slate-50 p-6 rounded-lg max-w-md mx-auto border border-slate-200 text-left rtl:text-right mb-8">
                <div className="flex items-center mb-3 text-navy-800">
                    <User className="w-5 h-5 mr-3 text-gold-500 rtl:ml-3 rtl:mr-0" /> 
                    <span className="font-bold">{formData.name}</span>
                </div>
                <div className="flex items-center mb-3 text-navy-800">
                    <Clock className="w-5 h-5 mr-3 text-gold-500 rtl:ml-3 rtl:mr-0" /> 
                    <span>{selectedDate && formatDate(new Date(selectedDate))} - {selectedTime}</span>
                </div>
                <div className="text-sm text-slate-500 pl-8 rtl:pr-8 rtl:pl-0">
                    {selectedService}
                </div>
            </div>

            <button 
                onClick={() => window.location.reload()}
                className="text-gold-600 hover:text-gold-700 font-medium underline"
            >
                Book Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingWizard;