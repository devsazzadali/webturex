import { ShoppingCart, Store, Code, Database, Package, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 const services = [
   { icon: ShoppingCart, titleKey: 'services.wordpress', descKey: 'services.wordpressDesc' },
   { icon: Store, titleKey: 'services.shopify', descKey: 'services.shopifyDesc' },
   { icon: Code, titleKey: 'services.custom', descKey: 'services.customDesc' },
   { icon: Database, titleKey: 'services.laravel', descKey: 'services.laravelDesc' },
   { icon: Package, titleKey: 'services.readymade', descKey: 'services.readymadeDesc' },
   { icon: Rocket, titleKey: 'services.saas', descKey: 'services.saasDesc' },
 ];
 
 const ServicesSection = () => {
   const { t } = useLanguage();
 
   return (
     <section className="py-20 md:py-32 bg-card">
       <div className="container mx-auto px-4">
         {/* Header */}
         <div className="text-center max-w-2xl mx-auto mb-16">
           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
             {t('services.title')}
           </h2>
           <p className="text-muted-foreground">
             {t('services.subtitle')}
           </p>
         </div>
 
         {/* Services Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {services.map((service, index) => (
              <Link
                to={`/contact?service=${encodeURIComponent(t(service.titleKey))}`}
               key={index}
               className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
             >
               <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                 <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
               </div>
               <h3 className="text-xl font-semibold text-foreground mb-2">
                 {t(service.titleKey)}
               </h3>
               <p className="text-muted-foreground text-sm">
                 {t(service.descKey)}
               </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Get Started <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
           ))}
         </div>
       </div>
     </section>
   );
 };
 
 export default ServicesSection;