 import { Award, Headphones, Zap, Shield } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 const features = [
   { icon: Award, titleKey: 'whyUs.quality', descKey: 'whyUs.qualityDesc' },
   { icon: Headphones, titleKey: 'whyUs.support', descKey: 'whyUs.supportDesc' },
   { icon: Zap, titleKey: 'whyUs.fast', descKey: 'whyUs.fastDesc' },
   { icon: Shield, titleKey: 'whyUs.secure', descKey: 'whyUs.secureDesc' },
 ];
 
 const WhyUsSection = () => {
   const { t } = useLanguage();
 
   return (
     <section className="py-20 md:py-32 bg-background">
       <div className="container mx-auto px-4">
         <div className="grid lg:grid-cols-2 gap-12 items-center">
           {/* Left Content */}
           <div>
             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
               {t('whyUs.title')}
             </h2>
             <p className="text-muted-foreground mb-8">
               {t('whyUs.subtitle')}
             </p>
 
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {features.map((feature, index) => (
                 <div key={index} className="flex gap-4">
                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                     <feature.icon className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <h4 className="font-semibold text-foreground mb-1">
                       {t(feature.titleKey)}
                     </h4>
                     <p className="text-sm text-muted-foreground">
                       {t(feature.descKey)}
                     </p>
                   </div>
                 </div>
               ))}
             </div>
           </div>
 
           {/* Right Visual */}
           <div className="relative">
             <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-accent/20 to-primary/5 p-8 flex items-center justify-center">
               <div className="text-center">
                 <div className="text-6xl md:text-8xl font-bold text-primary mb-4">5+</div>
                 <p className="text-xl text-muted-foreground">Years of Excellence</p>
               </div>
             </div>
             {/* Floating elements */}
             <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-primary/20 blur-2xl" />
             <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl bg-accent/30 blur-2xl" />
           </div>
         </div>
       </div>
     </section>
   );
 };
 
 export default WhyUsSection;