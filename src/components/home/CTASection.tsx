 import { ArrowRight } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 const CTASection = () => {
   const { t } = useLanguage();
 
   return (
     <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
       {/* Background decorations */}
       <div className="absolute inset-0">
         <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary-foreground/10 blur-3xl" />
         <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-primary-foreground/5 blur-3xl" />
       </div>
 
       <div className="container mx-auto px-4 relative z-10">
         <div className="max-w-3xl mx-auto text-center">
           <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
             {t('cta.title')}
           </h2>
           <p className="text-xl text-primary-foreground/80 mb-10">
             {t('cta.subtitle')}
           </p>
           <Button
             size="xl"
             className="bg-background text-foreground hover:bg-background/90 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
           >
             {t('cta.button')}
             <ArrowRight className="w-5 h-5" />
           </Button>
         </div>
       </div>
     </section>
   );
 };
 
 export default CTASection;