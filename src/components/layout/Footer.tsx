 import { Link } from 'react-router-dom';
 import { Facebook, Mail, Phone, MapPin } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 const Footer = () => {
   const { t } = useLanguage();
 
   return (
     <footer className="bg-card border-t border-border">
       <div className="container mx-auto px-4 py-12 md:py-16">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {/* Brand */}
           <div className="space-y-4">
             <Link to="/" className="flex items-center gap-2">
               <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                 <span className="text-primary-foreground font-bold text-xl">W</span>
               </div>
               <span className="text-xl font-bold text-foreground">WebTurex</span>
             </Link>
             <p className="text-sm text-muted-foreground">
               {t('footer.description')}
             </p>
             <div className="flex items-center gap-4">
               <a
                 href="https://facebook.com/webturex"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
               >
                 <Facebook className="w-5 h-5" />
               </a>
             </div>
           </div>
 
           {/* Quick Links */}
           <div>
             <h4 className="font-semibold text-foreground mb-4">{t('footer.quickLinks')}</h4>
             <nav className="space-y-3">
               <Link to="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('nav.home')}
               </Link>
               <Link to="/portfolio" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('nav.portfolio')}
               </Link>
               <Link to="/blog" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('nav.blog')}
               </Link>
             </nav>
           </div>
 
           {/* Services */}
           <div>
             <h4 className="font-semibold text-foreground mb-4">{t('footer.services')}</h4>
             <nav className="space-y-3">
               <Link to="/services" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('services.wordpress')}
               </Link>
               <Link to="/services" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('services.shopify')}
               </Link>
               <Link to="/services" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('services.custom')}
               </Link>
               <Link to="/services" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                 {t('services.saas')}
               </Link>
             </nav>
           </div>
 
           {/* Contact */}
           <div>
             <h4 className="font-semibold text-foreground mb-4">{t('footer.contact')}</h4>
             <div className="space-y-3">
               <a
                 href="mailto:hello@webturex.com"
                 className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
               >
                 <Mail className="w-4 h-4" />
                 hello@webturex.com
               </a>
               <a
                 href="tel:+8801700000000"
                 className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
               >
                 <Phone className="w-4 h-4" />
                 +880 1700 000 000
               </a>
               <div className="flex items-start gap-3 text-sm text-muted-foreground">
                 <MapPin className="w-4 h-4 mt-0.5" />
                 <span>Dhaka, Bangladesh</span>
               </div>
             </div>
           </div>
         </div>
 
         <div className="border-t border-border mt-12 pt-8">
           <p className="text-center text-sm text-muted-foreground">
             © {new Date().getFullYear()} WebTurex. {t('footer.rights')}
           </p>
         </div>
       </div>
     </footer>
   );
 };
 
 export default Footer;