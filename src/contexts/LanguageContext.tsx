 import React, { createContext, useContext, useState, ReactNode } from 'react';
 
 type Language = 'en' | 'bn';
 
 interface LanguageContextType {
   language: Language;
   setLanguage: (lang: Language) => void;
   t: (key: string) => string;
 }
 
 const translations: Record<Language, Record<string, string>> = {
   en: {
     // Navigation
     'nav.home': 'Home',
     'nav.services': 'Services',
     'nav.portfolio': 'Portfolio',
     'nav.products': 'Products',
     'nav.blog': 'Blog',
     'nav.contact': 'Contact',
     'nav.getQuote': 'Get Quote',
     
     // Hero
     'hero.title': 'Build Your E-commerce Empire',
     'hero.subtitle': 'Premium software development agency specializing in E-commerce solutions and SaaS products that drive growth.',
     'hero.cta1': 'Get Started',
     'hero.cta2': 'View Our Work',
     
     // Services
     'services.title': 'Our Services',
     'services.subtitle': 'End-to-end e-commerce and software solutions tailored for your success',
     'services.wordpress': 'WordPress E-commerce',
     'services.wordpressDesc': 'Powerful WooCommerce stores with custom themes and plugins',
     'services.shopify': 'Shopify Development',
     'services.shopifyDesc': 'Professional Shopify stores with custom themes and apps',
     'services.custom': 'Custom E-commerce',
     'services.customDesc': 'Fully custom-coded solutions built from scratch',
     'services.laravel': 'Laravel E-commerce',
     'services.laravelDesc': 'Robust Laravel-based e-commerce platforms',
     'services.readymade': 'Ready-made Solutions',
     'services.readymadeDesc': 'Pre-built websites ready to launch quickly',
     'services.saas': 'SaaS Development',
     'services.saasDesc': 'Scalable software as a service products',
     
     // Why Us
     'whyUs.title': 'Why Choose WebTurex?',
     'whyUs.subtitle': 'We deliver excellence in every project',
     'whyUs.quality': 'Premium Quality',
     'whyUs.qualityDesc': 'Clean, scalable code that stands the test of time',
     'whyUs.support': '24/7 Support',
     'whyUs.supportDesc': 'Always here when you need us, day or night',
     'whyUs.fast': 'Fast Delivery',
     'whyUs.fastDesc': 'Quick turnaround without compromising quality',
     'whyUs.secure': 'Secure & Reliable',
     'whyUs.secureDesc': 'Enterprise-grade security for your peace of mind',
     
     // CTA
     'cta.title': 'Ready to Transform Your Business?',
     'cta.subtitle': 'Let\'s build something amazing together',
     'cta.button': 'Start Your Project',
     
     // Footer
     'footer.description': 'Premium software development agency specializing in E-commerce solutions and SaaS products.',
     'footer.quickLinks': 'Quick Links',
     'footer.services': 'Services',
     'footer.contact': 'Contact Us',
     'footer.rights': 'All rights reserved.',
   },
   bn: {
     // Navigation
     'nav.home': 'হোম',
     'nav.services': 'সেবাসমূহ',
     'nav.portfolio': 'পোর্টফোলিও',
     'nav.products': 'প্রোডাক্ট',
     'nav.blog': 'ব্লগ',
     'nav.contact': 'যোগাযোগ',
     'nav.getQuote': 'কোটেশন নিন',
     
     // Hero
     'hero.title': 'আপনার ই-কমার্স সাম্রাজ্য গড়ুন',
     'hero.subtitle': 'প্রিমিয়াম সফটওয়্যার ডেভেলপমেন্ট এজেন্সি, ই-কমার্স সলিউশন এবং SaaS প্রোডাক্টে বিশেষজ্ঞ।',
     'hero.cta1': 'শুরু করুন',
     'hero.cta2': 'আমাদের কাজ দেখুন',
     
     // Services
     'services.title': 'আমাদের সেবাসমূহ',
     'services.subtitle': 'আপনার সাফল্যের জন্য তৈরি সম্পূর্ণ ই-কমার্স এবং সফটওয়্যার সলিউশন',
     'services.wordpress': 'ওয়ার্ডপ্রেস ই-কমার্স',
     'services.wordpressDesc': 'কাস্টম থিম এবং প্লাগইন সহ শক্তিশালী WooCommerce স্টোর',
     'services.shopify': 'শপিফাই ডেভেলপমেন্ট',
     'services.shopifyDesc': 'কাস্টম থিম এবং অ্যাপ সহ পেশাদার শপিফাই স্টোর',
     'services.custom': 'কাস্টম ই-কমার্স',
     'services.customDesc': 'সম্পূর্ণ কাস্টম-কোডেড সলিউশন',
     'services.laravel': 'লারাভেল ই-কমার্স',
     'services.laravelDesc': 'শক্তিশালী লারাভেল-ভিত্তিক ই-কমার্স প্ল্যাটফর্ম',
     'services.readymade': 'রেডিমেড সলিউশন',
     'services.readymadeDesc': 'দ্রুত লঞ্চের জন্য প্রস্তুত ওয়েবসাইট',
     'services.saas': 'SaaS ডেভেলপমেন্ট',
     'services.saasDesc': 'স্কেলেবল সফটওয়্যার অ্যাজ আ সার্ভিস প্রোডাক্ট',
     
     // Why Us
     'whyUs.title': 'কেন WebTurex বেছে নেবেন?',
     'whyUs.subtitle': 'প্রতিটি প্রজেক্টে আমরা শ্রেষ্ঠত্ব প্রদান করি',
     'whyUs.quality': 'প্রিমিয়াম কোয়ালিটি',
     'whyUs.qualityDesc': 'পরিষ্কার, স্কেলেবল কোড যা সময়ের পরীক্ষায় উত্তীর্ণ',
     'whyUs.support': '২৪/৭ সাপোর্ট',
     'whyUs.supportDesc': 'দিন-রাত সবসময় আপনার পাশে',
     'whyUs.fast': 'দ্রুত ডেলিভারি',
     'whyUs.fastDesc': 'মান অক্ষুণ্ণ রেখে দ্রুত কাজ সম্পন্ন',
     'whyUs.secure': 'নিরাপদ ও নির্ভরযোগ্য',
     'whyUs.secureDesc': 'আপনার মানসিক শান্তির জন্য এন্টারপ্রাইজ-গ্রেড সিকিউরিটি',
     
     // CTA
     'cta.title': 'আপনার ব্যবসা রূপান্তর করতে প্রস্তুত?',
     'cta.subtitle': 'আসুন একসাথে অসাধারণ কিছু তৈরি করি',
     'cta.button': 'আপনার প্রজেক্ট শুরু করুন',
     
     // Footer
     'footer.description': 'প্রিমিয়াম সফটওয়্যার ডেভেলপমেন্ট এজেন্সি, ই-কমার্স সলিউশন এবং SaaS প্রোডাক্টে বিশেষজ্ঞ।',
     'footer.quickLinks': 'দ্রুত লিংক',
     'footer.services': 'সেবাসমূহ',
     'footer.contact': 'যোগাযোগ করুন',
     'footer.rights': 'সর্বস্বত্ব সংরক্ষিত।',
   },
 };
 
 const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
 
 export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
   const [language, setLanguage] = useState<Language>('en');
 
   const t = (key: string): string => {
     return translations[language][key] || key;
   };
 
   return (
     <LanguageContext.Provider value={{ language, setLanguage, t }}>
       {children}
     </LanguageContext.Provider>
   );
 };
 
 export const useLanguage = (): LanguageContextType => {
   const context = useContext(LanguageContext);
   if (!context) {
     throw new Error('useLanguage must be used within a LanguageProvider');
   }
   return context;
 };