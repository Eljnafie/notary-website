
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import LanguageSwitcher from './LanguageSwitcher';
import { Menu, X, Scale, ChevronRight, Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const { t, dir } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/services', label: t.nav.services },
    { path: '/documents', label: t.nav.documents },
    { path: '/blog', label: t.nav.blog },
    { path: '/faq', label: t.nav.faq },
    { path: '/contact', label: t.nav.contact },
  ];

  return (
    <>
      <nav className="bg-navy-900 text-white sticky top-0 z-50 shadow-lg border-b border-navy-800 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse z-50" onClick={closeMenu}>
              <div className="p-2 bg-gold-600 rounded-lg shadow-lg shadow-gold-600/20">
                  <Scale className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="block text-lg md:text-xl font-serif font-bold tracking-wide leading-tight">EL JAYIDI</span>
                <span className="block text-[10px] text-gold-400 uppercase tracking-[0.2em] opacity-90">Notaire</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-1 rtl:space-x-reverse">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium px-3 py-2 rounded-md transition-all duration-200 ${
                    isActive(link.path) ? 'text-gold-500' : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4 rtl:space-x-reverse">
              <div className="w-px h-8 bg-navy-700 mx-2"></div>
              <LanguageSwitcher />
              <Link
                to="/appointment"
                className="bg-gold-600 hover:bg-gold-700 text-white px-6 py-2.5 rounded-md text-sm font-bold transition-all shadow-md hover:shadow-gold-600/20 transform hover:-translate-y-0.5"
              >
                {t.nav.bookAppointment}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-4">
               {/* Show simplified language switcher on mobile bar if needed, or keep inside menu */}
               <button onClick={toggleMenu} className="text-slate-300 hover:text-white p-2 focus:outline-none">
                <Menu className="h-8 w-8" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-navy-900/90 backdrop-blur-sm"
          onClick={closeMenu}
        ></div>

        {/* Sidebar Panel */}
        <div 
          className={`absolute top-0 bottom-0 w-[85%] max-w-sm bg-navy-900 shadow-2xl border-r border-navy-800 transform transition-transform duration-300 ease-out flex flex-col ${
            dir === 'rtl' 
              ? (isOpen ? 'right-0 translate-x-0' : 'right-0 translate-x-full') 
              : (isOpen ? 'left-0 translate-x-0' : 'left-0 -translate-x-full')
          }`}
        >
          {/* Sidebar Header */}
          <div className="p-6 flex justify-between items-center border-b border-navy-800">
             <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="p-1.5 bg-gold-600 rounded">
                    <Scale className="h-5 w-5 text-white" />
                </div>
                <span className="font-serif font-bold text-lg text-white">EL JAYIDI</span>
             </div>
             <button onClick={closeMenu} className="text-slate-400 hover:text-white p-1">
               <X className="h-6 w-6" />
             </button>
          </div>

          {/* Sidebar Links */}
          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-gold-600/10 text-gold-500'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className={`w-4 h-4 opacity-50 rtl:rotate-180 ${isActive(link.path) ? 'text-gold-500' : ''}`} />
              </Link>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="p-6 border-t border-navy-800 space-y-6 bg-navy-950/50">
             <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Language</span>
                <LanguageSwitcher />
             </div>
             
             <Link
                to="/appointment"
                onClick={closeMenu}
                className="block w-full text-center bg-gold-600 text-white px-5 py-3.5 rounded-lg font-bold shadow-lg"
            >
                {t.nav.bookAppointment}
            </Link>

            <div className="flex flex-col gap-3 text-sm text-slate-500 pt-2">
               <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-600" /> 
                  <span dir="ltr">+212 5 39 99 82 99</span>
               </div>
               <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-600" /> 
                  <span>etude.eljayidi@gmail.com</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
