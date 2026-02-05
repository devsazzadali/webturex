 import { useState } from 'react';
 import { Link } from 'react-router-dom';
 import { Menu, X, Globe, Settings } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { useAuth } from '@/hooks/useAuth';
 
 const Header = () => {
   const [isOpen, setIsOpen] = useState(false);
   const { language, setLanguage, t } = useLanguage();
  const { user, isAdmin } = useAuth();
 
   const navItems = [
     { key: 'nav.home', href: '/' },
     { key: 'nav.services', href: '/services' },
     { key: 'nav.portfolio', href: '/portfolio' },
     { key: 'nav.products', href: '/products' },
     { key: 'nav.blog', href: '/blog' },
     { key: 'nav.contact', href: '/contact' },
   ];
 
   return (
     <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
       <div className="container mx-auto px-4">
         <div className="flex items-center justify-between h-16 md:h-20">
           {/* Logo */}
           <Link to="/" className="flex items-center gap-2">
             <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
               <span className="text-primary-foreground font-bold text-xl">W</span>
             </div>
             <span className="text-xl font-bold text-foreground">WebTurex</span>
           </Link>
 
           {/* Desktop Navigation */}
           <nav className="hidden lg:flex items-center gap-8">
             {navItems.map((item) => (
               <Link
                 key={item.key}
                 to={item.href}
                 className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
               >
                 {t(item.key)}
               </Link>
             ))}
           </nav>
 
           {/* Right Actions */}
           <div className="hidden lg:flex items-center gap-4">
             {/* Language Switcher */}
             <button
               onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
               className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
             >
               <Globe className="w-4 h-4 text-muted-foreground" />
               <span className="text-sm font-medium text-muted-foreground">
                 {language === 'en' ? 'বাংলা' : 'English'}
               </span>
             </button>
            {isAdmin && (
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4" />
                  Admin
                </Button>
              </Link>
            )}
            <Link to={user ? '/admin' : '/contact'}>
              <Button>{t('nav.getQuote')}</Button>
            </Link>
           </div>
 
           {/* Mobile Menu Button */}
           <button
             className="lg:hidden p-2"
             onClick={() => setIsOpen(!isOpen)}
           >
             {isOpen ? (
               <X className="w-6 h-6 text-foreground" />
             ) : (
               <Menu className="w-6 h-6 text-foreground" />
             )}
           </button>
         </div>
 
         {/* Mobile Navigation */}
         {isOpen && (
           <div className="lg:hidden py-4 border-t border-border">
             <nav className="flex flex-col gap-4">
               {navItems.map((item) => (
                 <Link
                   key={item.key}
                   to={item.href}
                   className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                   onClick={() => setIsOpen(false)}
                 >
                   {t(item.key)}
                 </Link>
               ))}
               <div className="flex items-center gap-4 pt-4 border-t border-border">
                 <button
                   onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
                   className="flex items-center gap-2"
                 >
                   <Globe className="w-4 h-4 text-muted-foreground" />
                   <span className="text-sm font-medium text-muted-foreground">
                     {language === 'en' ? 'বাংলা' : 'English'}
                   </span>
                 </button>
                <Link to={user ? '/admin' : '/contact'} className="flex-1">
                  <Button className="w-full">{t('nav.getQuote')}</Button>
                </Link>
               </div>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-2 text-sm font-medium text-primary mt-4"
                  onClick={() => setIsOpen(false)}
                >
                  <Settings className="w-4 h-4" />
                  Admin Panel
                </Link>
              )}
             </nav>
           </div>
         )}
       </div>
     </header>
   );
 };
 
 export default Header;