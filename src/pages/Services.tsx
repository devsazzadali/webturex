 import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Button } from '@/components/ui/button';
 import { 
   ShoppingCart, 
   Store, 
   Code, 
   Database, 
   Package, 
   Rocket,
   ArrowRight,
   Check,
   LucideIcon
 } from 'lucide-react';
 import { supabase } from '@/integrations/supabase/client';
 import type { Tables } from '@/integrations/supabase/types';
 
 const iconMap: Record<string, LucideIcon> = {
   ShoppingCart,
   Store,
   Code,
   Database,
   Package,
   Rocket,
 };
 
 const Services = () => {
   const { t, language } = useLanguage();
   const [services, setServices] = useState<Tables<'services'>[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchServices = async () => {
       const { data } = await supabase
         .from('services')
         .select('*')
         .eq('published', true)
         .order('sort_order', { ascending: true });
       setServices(data || []);
       setLoading(false);
     };
     fetchServices();
   }, []);
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         {/* Hero */}
         <section className="py-20 md:py-32 bg-card">
           <div className="container mx-auto px-4 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
               {t('services.title')}
             </h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
               {t('services.subtitle')}
             </p>
           </div>
         </section>
 
         {/* Services Grid */}
         <section className="py-20 bg-background">
           <div className="container mx-auto px-4">
             {loading ? (
               <div className="flex justify-center py-20">
                 <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
               </div>
             ) : services.length === 0 ? (
               <div className="text-center py-20 text-muted-foreground">
                 No services available yet.
               </div>
             ) : (
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {services.map((service) => {
                   const IconComponent = iconMap[service.icon || 'Code'] || Code;
                   const title = language === 'bn' && service.title_bn ? service.title_bn : service.title;
                   const description = language === 'bn' && service.description_bn ? service.description_bn : service.description;
                   const features = (service.features as string[]) || [];
                   
                   return (
                     <div
                       key={service.id}
                       className="group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                     >
                       <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                         <IconComponent className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                       </div>
                       <h3 className="text-2xl font-semibold text-foreground mb-3">
                         {title}
                       </h3>
                       <p className="text-muted-foreground mb-6">
                         {description || ''}
                       </p>
                       <ul className="space-y-2 mb-6">
                         {features.map((feature, idx) => (
                           <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                             <Check className="w-4 h-4 text-primary" />
                             {feature}
                           </li>
                         ))}
                       </ul>
                      <Link to={`/contact?service=${encodeURIComponent(title)}`}>
                        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          Get Started <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                     </div>
                   );
                 })}
               </div>
             )}
           </div>
         </section>
       </main>
       <Footer />
       <WhatsAppButton />
     </div>
   );
 };
 
 export default Services;